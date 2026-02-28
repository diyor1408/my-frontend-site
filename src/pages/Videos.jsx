import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Nav from '../components/Nav';
import './videos.css';

const Videos = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    axios.get('https://my-backend-rx8y.onrender.com/api/videos')
      .then(res => setVideos(res.data))
      .catch(err => console.error(err));
  }, []);

  // YouTube rasm manzilini olish
  const getThumbnail = (url) => {
    let videoId = '';
    if (url.includes('v=')) videoId = url.split('v=')[1].split('&')[0];
    else if (url.includes('youtu.be/')) videoId = url.split('youtu.be/')[1].split('?')[0];
    else if (url.includes('embed/')) videoId = url.split('embed/')[1].split('?')[0];

    return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
  };

  return (
    <>
      <Nav />
      <div className="videos-container">
        <h1 className="page-title">Tibbiy Videodarslar</h1>
        <div className="videos-grid">
          {videos.map(video => (
            <Link to={`/video/${video._id}`} key={video._id} className="video-card" style={{ textDecoration: 'none' }}>
              <div className="video-wrapper" style={{ position: 'relative', overflow: 'hidden', borderRadius: '10px' }}>
                <img
                  src={getThumbnail(video.url)}
                  alt={video.title}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
                <div className="play-btn-overlay">
                  <span style={{ fontSize: '40px', color: 'white' }}>▶️</span>
                </div>
              </div>
              <h3 className="video-title" style={{ padding: '10px', color: '#333' }}>{video.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default Videos;