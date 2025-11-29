import React, { useRef } from 'react';

const VideoCard = ({ video, index }) => {
  const videoRef = useRef(null);
  const videoSrc = `http://localhost:8080/stream/with-id/${video.id}`;

  const handleVideoClick = (e) => {
    // Don't interfere with native video controls
    e.stopPropagation();
  };

  const handleContainerClick = (e) => {
    // Only handle clicks outside the video element
    if (e.target === e.currentTarget) {
      const video = videoRef.current;
      if (video.paused) {
        video.play().catch(error => {
          console.error('Error playing video:', error);
        });
      } else {
        video.pause();
      }
    }
  };

  return (
    <div className="card">
      <div className="card-title">
        {video.name || 'Untitled Video'}
      </div>
      
      <div className="video-container" onClick={handleContainerClick}>
        <video 
          ref={videoRef}
          onClick={handleVideoClick}
          controls
          preload="metadata"
          poster={`data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='169' viewBox='0 0 300 169'><rect width='300' height='169' fill='%23667eea'/><text x='50%' y='50%' font-family='Arial' font-size='18' fill='white' text-anchor='middle' dy='.3em'>${video.name || 'Video'}</text></svg>`}
        >
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      
      <div className="card-description">
        {video.description || 'No description available for this video.'}
      </div>
      
      <div className="card-footer">
        <div className="video-info">
          <span className="video-id">ID: {video.id}</span>
          {video.duration && (
            <span className="video-duration">⏱️ {video.duration}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoCard;