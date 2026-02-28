import React from 'react';
import { FaTelegram, FaInstagram, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import './footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* 1. Biz haqimizda */}
        <div className="footer-section">
          <h3>DR.MED</h3>
          <p>
            Bizning maqsadimiz — har bir xonadonga sifatli va tezkor tibbiy maslahatlarni yetkazishdir. 
            Salomatligingiz biz uchun muhim.
          </p>
          <div className="social-links">
            <a href="https://t.me/tursunboy_ibrakhimov0203" className="social-icon"><FaTelegram /></a>
            <a href="#" className="social-icon"><FaInstagram /></a>
          </div>
        </div>

        {/* 2. Tezkor havolalar */}
        <div className="footer-section">
          <h3>Sahifalar</h3>
          <ul>
            <li><a href="#home">Asosiy</a></li>
            <li><a href="#services">Xizmatlar</a></li>
            <li><a href="#about">Biz haqimizda</a></li>
            <li><a href="#contact">Bog'lanish</a></li>
          </ul>
        </div>

        {/* 3. Xizmatlarimiz */}
        <div className="footer-section">
          <h3>Yordam</h3>
          <ul>
            <li><a href="#">Tez yordam</a></li>
            <li><a href="#">Onlayn konsultatsiya</a></li>
            <li><a href="#">Tibbiy maqolalar</a></li>
            <li><a href="#">Savol-javoblar</a></li>
          </ul>
        </div>

        {/* 4. Kontaktlar */}
        <div className="footer-section">
          <h3>Bog'lanish</h3>
          <ul>
            <li><FaPhone /> +998 93 611 83 02</li>
            <li><FaEnvelope /> asadbekuz483@gmail.com</li>
            <li><FaMapMarkerAlt /> Surkhandaryo viloyati Boysun tumani</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} DR.MED Tibbiy Portali. Barcha huquqlar himoyalangan.</p>
      </div>
    </footer>
  );
};

export default Footer;