import React from 'react';
import Nav from '../components/Nav';
import './bookDetail.css';
import bookImg from '../images/tibbiy-yordam.png';
import TelegramChannel from '../components/TelegramChannel'

const OurBook = () => {
    return (
        <>
            <Nav />
            <div className="book-page-wrapper">
                {/* Asosiy Sarlavha Qismi */}
                <section className="hero-section">
                    <div className="book-promo-content">
                        <div className="book-promo-visual">
                            <img src={bookImg} alt="Tez tibbiy yordam kitobi" className="floating-img" />
                            <div className="book-shadow"></div>
                        </div>

                        <div className="book-promo-details">
                            <div className="exclusive-badge">Yagona va Noyob Nashr</div>
                            <h1>Tez Tibbiy Yordam Asoslari</h1>
                            <p className="main-description">
                                Ushbu kitob O'zbekistonda o'xshashi yo'q qo'llanma bo'lib, har bir soniya g'animat bo'lgan vaziyatlarda sizning eng ishonchli maslahatdoshingizga aylanadi. Bu shunchaki kitob emas — bu qutqaruvchi bilimdir!
                            </p>

                            <div className="delivery-info">
                                <span className="delivery-icon">🚚</span>
                                <p><strong>UzPost:</strong> O'zbekistonning barcha hududlariga tezkor yetkazib berish mavjud!</p>
                            </div>

                            <div className="promo-actions">
                                <a href="https://t.me/DrAdmin_01" className="buy-now-btn">Hozir Buyurtma Berish</a>
                                <span className="stock-info">📦 Omborxonada oz qoldi!</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- YANGI QO'SHILGAN: MUNDARIJA QISMI --- */}
                <section className="book-contents-section">
                    <h2 className="section-title">Kitob mundarijasi</h2>
                    <div className="accordion-container">
                        <details>
                            <summary>1-BOB: Kirish va huquqiy asoslar</summary>
                            <div className="details-content">
                                <p>Tez yordam ko'rsatishning qonuniy tartiblari va xavfsizlik qoidalari haqida to'liq ma'lumot.</p>
                            </div>
                        </details>
                        <details>
                            <summary>2-BOB: Reanimatsiya algoritmlari</summary>
                            <div className="details-content">
                                <p>Yurak-o'pka reanimatsiyasi (CPR) va sun'iy nafas berishning zamonaviy usullari.</p>
                            </div>
                        </details>
                        <details>
                            <summary>3-BOB: Jarohatlar va qon ketish</summary>
                            <div className="details-content">
                                <p>Turli darajadagi jarohatlarda qonni to'xtatish va bog'lam qo'yish sirlari.</p>
                            </div>
                        </details>
                    </div>
                </section>

                {/* Nega bu kitob noyob? Qismi */}
                <section className="why-this-book">
                    <h2 className="section-title">Nega aynan ushbu kitobni olishingiz kerak?</h2>
                    <div className="benefits-grid">
                        <div className="benefit-card">
                            <h3>💎 Noyob Ma'lumotlar</h3>
                            <p>Boshqa hech qaysi adabiyotda uchramaydigan, amaliy tajribalarga asoslangan tushunarli metodika.</p>
                        </div>
                        <div className="benefit-card">
                            <h3>🩺 Professional Yondashuv</h3>
                            <p>Soddalashtirilgan tibbiy til — uni tushunish uchun shifokor bo'lish shart emas.</p>
                        </div>
                        <div className="benefit-card">
                            <h3>⚡️ Har bir soniya muhim</h3>
                            <p>Favqulodda vaziyatlarda qo'rqib qolmaslik va to'g'ri yordam berish algoritmlari.</p>
                        </div>
                    </div>
                </section>

                {/* --- YANGI QO'SHILGAN: TESTIMONIALS (FIKRLAR) --- */}
                <section className="testimonials-section">
                    <h2 className="section-title">O'quvchilarimiz fikri</h2>
                    <div className="testimonials-grid">
                        <div className="testimonial-card">
                            <div className="user-info">
                                <div className="user-avatar" style={{ backgroundColor: '#3498db' }}>S</div>
                                <div>
                                    <h4>Sardorbek M.</h4>
                                    <span>TTA talabasi</span>
                                </div>
                            </div>
                            <p>"Kitob juda tushunarli tilda yozilgan. Amaliyot uchun eng yaxshi qo'llanma!"</p>
                            <div className="stars">★★★★★</div>
                        </div>
                        <div className="testimonial-card">
                            <div className="user-info">
                                <div className="user-avatar" style={{ backgroundColor: '#e67e22' }}>D</div>
                                <div>
                                    <h4>Dr. Dilshod</h4>
                                    <span>Shifokor</span>
                                </div>
                            </div>
                            <p>"Har bir xonadonda bo'lishi kerak bo'lgan bilimlar jamlangan. Tavsiya qilaman."</p>
                            <div className="stars">★★★★★</div>
                        </div>
                    </div>
                </section>

                <div className='Channel'>
                    <TelegramChannel />
                </div>
            </div>
        </>
    );
};

export default OurBook;