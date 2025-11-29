package com.genuinecoder.movie_streaming_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class MovieCatalogService {

    public static final String CATALOG_SERVICE = "http://movie-catalog-service";

    @Autowired
    private RestTemplate restTemplate;

    public String getMoviePath(Long movieInfoId) {
        try {
            ResponseEntity<String> response = restTemplate.getForEntity(
                    CATALOG_SERVICE + "/movie-info/find-path-by-id/{movieInfoId}",
                    String.class,
                    movieInfoId
            );

            // Check if response is successful and body is not null
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                return response.getBody();
            } else {
                throw new RuntimeException("Movie not found for ID: " + movieInfoId);
            }

        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch movie path for ID: " + movieInfoId, e);
        }
    }
}