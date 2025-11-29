package com.genuinecoder.movie_streaming_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.util.logging.Logger;

@RestController
public class MovieStreamController {
    public static final Logger log = Logger.getLogger(MovieStreamController.class.getName());

    public static final String VIDEO_DIRECTORY = "D:\\Stream\\";

    @Autowired
    private MovieCatalogService movieCatalogService;

    @GetMapping("/stream/{videopath}")
    public ResponseEntity<InputStreamResource> streamVideo(@PathVariable String videopath) throws FileNotFoundException {
        log.info("Streaming video: " + videopath);
        File file = new File(VIDEO_DIRECTORY + videopath);

        if (file.exists() && file.isFile()) {
            InputStreamResource inputStreamResource = new InputStreamResource(new FileInputStream(file));

            log.info("Video file found: " + file.getAbsolutePath());
            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType("video/mp4"))
                    .body(inputStreamResource);
        } else {
            log.warning("Video file not found: " + file.getAbsolutePath());
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/stream/with-id/{videoInfoId}")
    public ResponseEntity<InputStreamResource> streamVideoById(@PathVariable long videoInfoId) throws FileNotFoundException {
        log.info("Streaming video by ID: " + videoInfoId);
        try {
            String moviePath = movieCatalogService.getMoviePath(videoInfoId);
            log.info("Retrieved movie path: " + moviePath + " for ID: " + videoInfoId);

            if (moviePath == null || moviePath.trim().isEmpty()) {
                log.warning("Movie path not found for ID: " + videoInfoId);
                return ResponseEntity.notFound().build();
            }

            return streamVideo(moviePath);

        } catch (Exception e) {
            log.severe("Error streaming video for ID: " + videoInfoId + " - " + e.getMessage());
            return ResponseEntity.internalServerError().build();
        }
    }

    // Add a test endpoint
    @GetMapping("/test")
    public String test() {
        return "Movie Streaming Service is working!";
    }
}