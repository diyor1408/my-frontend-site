import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Nav from '../components/Nav';
import './videoDetail.css'; // Yangi CSS faylni ulaymiz

const VideoDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [video, setVideo] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`https://my-backend-rx8y.onrender.com/api/videos/${id}`)
            .then(res => {
                setVideo(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Video yuklashda xato:", err);
                setLoading(false);
            });
    }, [id]);

    const getEmbedUrl = (url) => {
        if (!url) return '';
        if (url.includes('/embed/')) return url;

        let videoId = '';
        if (url.includes('v=')) {
            videoId = url.split('v=')[1].split('&')[0];
        } else if (url.includes('youtu.be/')) {
            videoId = url.split('youtu.be/')[1].split('?')[0];
        }

        return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : url;
    };

    if (loading) return <div className="video-status-msg">Yuklanmoqda...</div>;
    if (!video) return <div className="video-status-msg">Video topilmadi.</div>;

    return (
        <>
            <Nav />
            <div className="video-detail-main-container">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    ⬅️ Orqaga qaytish
                </button>

                <div className="main-video-player-box">
                    <iframe
                        className="responsive-iframe"
                        src={getEmbedUrl(video.url)}
                        title={video.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>

                <h1 className="detail-video-title">{video.title}</h1>
                <hr className="detail-divider" />
                <p className="detail-video-description">
                    Ushbu videodars orqali siz mavzu bo'yicha to'liq va batafsil ma'lumot olishingiz mumkin.
                    Sizga tushunarsiz bo'lgan savollarni mutaxassislarimizga yo'llashingiz mumkin.
                </p>
            </div>
        </>
    );
};

export default VideoDetail;