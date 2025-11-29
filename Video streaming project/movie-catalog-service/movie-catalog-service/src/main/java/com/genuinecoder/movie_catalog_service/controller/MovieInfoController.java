package com.genuinecoder.movie_catalog_service.controller;

import com.genuinecoder.movie_catalog_service.model.MovieInfo;
import com.genuinecoder.movie_catalog_service.model.MovieInfoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/movie-info") // Added base mapping
public class MovieInfoController {

    @Autowired
    private MovieInfoRepository repository;

    @PostMapping("/save")
    public List<MovieInfo> postAll(@RequestBody List<MovieInfo> movieInfoList) { // Fixed parameter name
        return repository.saveAll(movieInfoList);
    }

    @GetMapping("/list")
    public List<MovieInfo> getAll() {
        return repository.findAll();
    }

    @GetMapping("/find-path-by-id/{movieInfoId}")
    public ResponseEntity<String> findPathById(@PathVariable long movieInfoId) { // Changed return type
        Optional<MovieInfo> videoInfoOptional = repository.findById(movieInfoId); // Fixed variable name

        if (videoInfoOptional.isPresent()) {
            return ResponseEntity.ok(videoInfoOptional.get().getPath());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Add this endpoint to check if service is working
    @GetMapping("/test")
    public String test() {
        return "Movie Catalog Service is working!";
    }
}