import React, { useState, useEffect } from 'react';
import VideoCard from './components/VideoCard';
import './App.css';

function App() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadVideos();
  }, []);

  const testBackendConnection = async () => {
    try {
      console.log('Testing backend connection...');
      await fetch('http://localhost:8080', {
        method: 'HEAD',
        mode: 'no-cors'
      });
      console.log('Backend is reachable');
      return true;
    } catch (error) {
      throw new Error('Backend server is not accessible. Please ensure it is running on port 8080.');
    }
  };

  const fetchVideos = async () => {
    const response = await fetch('http://localhost:8080/movie-info/list', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      }
    });
    
    if (!response.ok) {
      throw new Error(`Backend returned error: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  };

  const loadVideos = async () => {
    try {
      setLoading(true);
      setError(null);
      await testBackendConnection();
      const data = await fetchVideos();
      setVideos(data || []);
    } catch (err) {
      setError(err.message);
      console.error('Error loading videos:', err);
    } finally {
      setLoading(false);
    }
  };

  const testBackendManually = async () => {
    const tests = [
      'http://localhost:8080',
      'http://localhost:8080/movie-info/list',
      'http://127.0.0.1:8080/movie-info/list'
    ];
    
    for (const url of tests) {
      try {
        const response = await fetch(url);
        console.log(`✓ ${url} - Status: ${response.status}`);
        alert(`✓ ${url} is accessible!`);
        return;
      } catch (error) {
        console.log(`✗ ${url} - Failed`);
      }
    }
    alert('All connection attempts failed. Please check your backend server.');
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="loading-spinner"></div>
          <div>Loading amazing videos...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="header">
          <h1>Video Gallery</h1>
          <p>Your personal video collection</p>
        </div>
        <div className="error">
          <h3>🚫 Connection Failed</h3>
          <p>{error}</p>
          <div className="debug-info">
            <p><strong>🚀 Troubleshooting steps:</strong></p>
            <ol>
              <li>Ensure backend is running on port 8080</li>
              <li>Check if http://localhost:8080 is accessible in your browser</li>
              <li>Verify no firewall is blocking the connection</li>
              <li>Try restarting both frontend and backend servers</li>
            </ol>
            <button onClick={loadVideos}>🔄 Retry Connection</button>
            <button onClick={testBackendManually}>🔍 Test Connection</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="header">
        <h1>🎬 IT Stream</h1>
        <p>An IT Lectures streaming OTT platform</p>
        {videos.length > 0 && (
          <p className="video-count">{videos.length} video{videos.length !== 1 ? 's' : ''} available</p>
        )}
      </div>
      
      <div className="card-container">
        {videos.length === 0 ? (
          <div className="empty-state">
            <h3>No videos found 📹</h3>
            <p>It looks like your video collection is empty.</p>
            <button onClick={loadVideos} style={{marginTop: '20px'}}>
              🔄 Refresh
            </button>
          </div>
        ) : (
          videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))
        )}
      </div>
    </div>
  );
}

export default App;