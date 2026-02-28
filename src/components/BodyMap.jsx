import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './bodyMap.css';

// Rasmlar
import bodyImg from '../images/body.png';
import miyaImg from '../images/miya.jpg';
import ichakImg from '../images/ichak.jpg';
import yurakImg from '../images/yurak.jpg';
import jigarImg from '../images/jigar.jpg';
import opkaImg from '../images/opka.jpg';
import oshqozonImg from '../images/oshqozon.jpg';

const BodyMap = () => {
  const [selectedOrgan, setSelectedOrgan] = useState(null);
  const navigate = useNavigate();

  const organsInfo = {
    head: { name: "Bosh (Miya)", info: "Miya organizmning boshqaruv markazi...", image: miyaImg },
    heart: { name: "Yurak", info: "Yurak qonni butun tana bo'ylab haydaydi...", image: yurakImg },
    lungs: { name: "O'pka", info: "O'pka nafas olish tizimining asosiy a'zosi...", image: opkaImg },
    liver: { name: "Jigar", info: "Jigar qonni toksinlardan tozalaydi...", image: jigarImg },
    stomach: { name: "Oshqozon", info: "Oshqozon ovqatni parchalash bilan shug'ullanadi...", image: oshqozonImg },
    intestines: { name: "Ichaklar", info: "Ichaklar ozuqa moddalarining so'rilish markazi...", image: ichakImg }
  };

  return (
    <div className="module-container">
      <div className="module-header">
        <h2>👤 Interaktiv Tana Xaritasi</h2>
        <p>A'zoni tanlang va batafsil ma'lumot oling</p>
      </div>

      <div className="body-map-wrapper">
        <div className="image-container">
          <img src={bodyImg} alt="Inson tanasi" className="main-body-img" />
          
          <div className="hotspot head-point" onClick={() => setSelectedOrgan(organsInfo.head)}></div>
          <div className="hotspot heart-point" onClick={() => setSelectedOrgan(organsInfo.heart)}></div>
          <div className="hotspot lungs-point" onClick={() => setSelectedOrgan(organsInfo.lungs)}></div>
          <div className="hotspot liver-point" onClick={() => setSelectedOrgan(organsInfo.liver)}></div>
          <div className="hotspot stomach-point" onClick={() => setSelectedOrgan(organsInfo.stomach)}></div>
          <div className="hotspot intestines-point" onClick={() => setSelectedOrgan(organsInfo.intestines)}></div>
        </div>

        <div className="organ-info-panel">
          {selectedOrgan ? (
            <div className="organ-card animate-slide">
              <div className="organ-image-box">
                <img src={selectedOrgan.image} alt={selectedOrgan.name} className="organ-detail-img" />
              </div>
              <h3>{selectedOrgan.name}</h3>
              <div className="organ-divider"></div>
              <p>{selectedOrgan.info}</p>
              
              {/* SHUNCHAKI SAHIFAGA O'TISH */}
              <button 
                className="calc-main-btn" 
                onClick={() => navigate('/articles')} 
              >
                Batafsil maqolalar
              </button>
              
            </div>
          ) : (
            <div className="select-prompt">
              <div className="pulse-circle">?</div>
              <p>Ma'lumot olish uchun tana a'zolaridan birini tanlang</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BodyMap;