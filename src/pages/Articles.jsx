import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './article.css';
import Nav from '../components/Nav';

const Articles = () => {
  const [articles, setArticles] = useState([]);

useEffect(() => {
  const fetchArticles = async () => {
    try {
      const res = await axios.get('https://my-backend-rx8y.onrender.com/api/articles');
      console.log("Maqolalar:", res.data); // <-- SHUNI YOZIB KONSOLNI TEKSHIRING
      setArticles(res.data);
    } catch (err) {
      console.error(err);
    }
  };
  fetchArticles();
}, []);
  return (
    <>
      <Nav />
      <div className="articles-container">
        <h1 style={{ textAlign: 'center', color: '#800000', margin: '30px 0' }}>
          Tibbiy Maqolalar va Qo'llanmalar
        </h1>

        <div className="articles-grid">
          {articles.length > 0 ? (
            articles.map((article) => (
              <div className="article-card" key={article._id}>
                {/* 1. RASM QISMI (FAQAT VIZUAL UCHUN) */}
                <div className="article-image-wrapper">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="article-image"
                  />
                </div>

                {/* 2. MATN QISMI */}
                <div className="article-body">
                  <h3 className="article-title">{article.title}</h3>
                  <p className="article-content">
                    {article.content.substring(0, 100)}...
                  </p>

                  {/* 3. TUGMA (FAQAT PDF/FAYLNI OCHADI) */}
                  <a
                    href={article.pdfFile} // <-- aynan shu maydon nomini tekshiring
                    target="_blank"
                    rel="noreferrer"
                    className="read-more-btn"
                  >
                    📄 Batafsil o'qish
                  </a>
                </div>
              </div>
            ))
          ) : (
            <p style={{ textAlign: 'center', width: '100%' }}>Maqolalar yuklanmoqda...</p>
          )}
        </div>
      </div>
    </>
  );
};

export default Articles;