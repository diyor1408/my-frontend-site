import React, { useState, useEffect, useRef } from 'react';
import { initializeApp } from "firebase/app";
import { getDatabase, ref, push, onValue, serverTimestamp, remove, query, limitToLast } from "firebase/database";
import Nav from '../components/Nav';
import './contactPage.css';
import TelegramChannel from '../components/TelegramChannel'
import logo from '../images/logo.png'

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyD3rC1g9GOCUBQ9EoV-ZjpUBXCwgIeCuBQ",
  authDomain: "med-kitob-chat.firebaseapp.com",
  databaseURL: "https://med-kitob-chat-default-rtdb.firebaseio.com",
  projectId: "med-kitob-chat",
  storageBucket: "med-kitob-chat.firebasestorage.app",
  messagingSenderId: "797148419989",
  appId: "1:797148419989:web:ede1504ffe34b8e4c6889c",
  measurementId: "G-B3JG4TJTE8"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const ContactPage = () => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const chatEndRef = useRef(null);

  const savedUser = JSON.parse(localStorage.getItem("user"));
  const currentUserName = savedUser?.name || "Mehmon";
  const isAdmin = savedUser?.role === "admin" || currentUserName.toLowerCase() === "admin";

  // Xabarni o'chirish funksiyasi
  const handleDelete = (id) => {
    if (window.confirm("Ushbu xabarni o'chirishni xohlaysizmi?")) {
      remove(ref(db, `global_chat/${id}`))
        .then(() => console.log("Xabar o'chirildi"))
        .catch((error) => console.error("Xatolik:", error));
    }
  };
  
  useEffect(() => {
    try {
      const messagesRef = query(ref(db, 'global_chat'), limitToLast(50));
      onValue(messagesRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const list = Object.entries(data).map(([id, val]) => ({ id, ...val }));
          setMessages(list.sort((a, b) => a.timestamp - b.timestamp));
        } else {
          setMessages([]); // Agar xabarlar bo'lmasa bo'sh massiv
        }
      });
    } catch (err) {
      console.error("Firebase ulanishda xato:", err);
    }
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const messageData = {
      user: currentUserName,
      text: inputText,
      type: isAdmin ? "admin" : "user",
      timestamp: serverTimestamp()
    };

    if (replyTo) {
      messageData.reply = { user: replyTo.user, text: replyTo.text };
    }

    push(ref(db, 'global_chat'), messageData);
    setInputText("");
    setReplyTo(null);
  };

  const formatTime = (t) => t ? new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "";

  return (
    <>
      <Nav />
      <div className="contact-page-wrapper">
        <div className="contact-container">

          <div className="contact-header">
            <h1>Bog'lanish va Yordam</h1>
            <p>Biz bilan 24/7 aloqada bo'ling</p>
          </div>

          <div className="contact-content-grid">

            {/* CHAP TARAF: MA'LUMOTLAR BLOKI */}
            <div className="contact-info-panel">
              <div className="info-card">
                <div className="info-icon">
                  <img src={logo} alt="logo" style={{width: '100%', borderRadius: '10px'}} />
                </div>
                <div className="info-texts">
                  <h3>Dr.Ibrakhimov Jamoasi</h3>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">📞</div>
                <div className="info-texts">
                  <h3>Telefon raqam</h3>
                  <p>+998 93 611 83 02</p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">✈️</div>
                <div className="info-texts">
                  <h3>Telegram</h3>
                  <a href="https://t.me/Asadbek_Ravshanov" target="_blank" rel="noreferrer">@Asadbek_Ravshanov</a>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">📍</div>
                <div className="info-texts">
                  <h3>Manzil</h3>
                  <p>Surxondaryo viloyati, Boysun tumani</p>
                </div>
              </div>
              <div className="direct-admin-box">
                <h4>Admin bilan bog'lanish</h4>
                <p>Tezkor savollar uchun qo'ng'iroq qiling:</p>
                <a href="tel:+998936118302" className="call-now-btn">Qo'ng'iroq qilish</a>
              </div>
            </div>

            {/* O'NG TARAF: CHAT BLOKI */}
            <div className="chat-main-area">
              <div className="chat-messages-area">
                {messages.length === 0 && <p className="no-msg">Hozircha xabarlar yo'q...</p>}
                {messages.map((msg) => (
                  <div key={msg.id} className={`chat-bubble-wrapper ${msg.type === 'admin' ? 'admin-side' : 'user-side'}`}>
                    <div className={`chat-bubble ${msg.type === 'admin' ? 'admin-msg' : 'user-msg'}`}>
                      {msg.reply && (
                        <div className="msg-reply-box">
                          <small><b>{msg.reply.user}</b></small>
                          <p>{msg.reply.text.substring(0, 30)}...</p>
                        </div>
                      )}
                      <div className="msg-header">
                        <span className="msg-author">
                          {msg.user}
                          {msg.type === 'admin' && <span className="admin-tag">ADMIN</span>}
                        </span>
                        <div className="msg-meta">
                          <span className="msg-time">{formatTime(msg.timestamp)}</span>
                          <button className="reply-btn" onClick={() => setReplyTo(msg)}>↩</button>
                          
                          {/* MANA SHU TUGMA QO'SHILDI */}
                          {isAdmin && (
                            <button className="del-btn" onClick={() => handleDelete(msg.id)} title="Xabarni o'chirish">
                              &times;
                            </button>
                          )}
                        </div>
                      </div>
                      <p className="msg-text">{msg.text}</p>
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              {replyTo && (
                <div className="reply-preview-container">
                  <div className="reply-preview-content">
                    <small>Javob: <b>{replyTo.user}</b></small>
                    <p>{replyTo.text.substring(0, 40)}...</p>
                  </div>
                  <button className="close-reply" onClick={() => setReplyTo(null)}>&times;</button>
                </div>
              )}

              <form className="chat-input-box" onSubmit={handleSend}>
                <input
                  type="text"
                  placeholder="Xabar yozing..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                />
                <button type="submit" className="send-btn">Yuborish</button>
              </form>
            </div>

          </div>
          <TelegramChannel />
        </div>
      </div>
    </>
  );
};

export default ContactPage;