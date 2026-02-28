import React from 'react';
import { FaTelegramPlane, FaUsers, FaRegCommentDots } from 'react-icons/fa';
import '../components/telegramchannel.css'; // Stilni import qilish

const TelegramChannel = () => {
  const channelLink = "https://t.me/tursunboy_ibrakhimov0203"; 

  return (
    <div className="telegram-card">
      <div className="telegram-header">
        <div className="telegram-icon-box">
          <FaTelegramPlane size={35} color="#0088cc" />
        </div>
        <div className="telegram-info">
          <h2>Bizning Telegram Kanal</h2>
          <p>
            Tibbiyot olamidagi yangiliklar va mutaxassislar bilan jonli muloqot markazi.
          </p>
        </div>
      </div>

      <div className="telegram-stats">
        <div className="stat-item">
          <FaUsers size={18} />
          <span>14,000+ Obunachilar</span>
        </div>
        <div className="stat-item">
          <FaRegCommentDots size={18} />
          <span>Savol-javoblar bo'limi</span>
        </div>
      </div>

      <a 
        href={channelLink} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="telegram-btn"
      >
        <FaTelegramPlane /> Kanalga obuna bo'lish
      </a>
    </div>
  );
};

export default TelegramChannel;