import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Nav from '../components/Nav';
import './admin.css';

const Admin = () => {
  // --- STATE-LAR ---
  const [users, setUsers] = useState([]);
  const [allArticles, setAllArticles] = useState([]);
  const [activeTab, setActiveTab] = useState('users');
  const [allVideos, setAllVideos] = useState([]);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);

  const [videoTitle, setVideoTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');

  const navigate = useNavigate();

  // --- 1. KIRISHNI TEKSHIRISH VA MA'LUMOTLARNI YUKLASH ---
  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem('user'));
    if (!loggedInUser || loggedInUser.email !== 'admin@dr-med.uz') {
      navigate('/');
      return;
    }
    fetchAllData();
  }, [navigate]);

  const fetchAllData = async () => {
    try {
      // Foydalanuvchilarni yuklash
      const userRes = await axios.get('https://my-backend-rx8y.onrender.com/api/users');
      setUsers(Array.isArray(userRes.data) ? userRes.data : []);

      // Videolarni yuklash
      const videoRes = await axios.get('https://my-backend-rx8y.onrender.com/api/videos');
      setAllVideos(Array.isArray(videoRes.data) ? videoRes.data : []);

      // Maqolalarni yuklash (Sizda shu qolgan edi)
      const articleRes = await axios.get('https://my-backend-rx8y.onrender.com/api/articles');
      setAllArticles(Array.isArray(articleRes.data) ? articleRes.data : []);
    } catch (err) {
      console.error("Ma'lumot olishda xato:", err);
      setUsers([]);
      setAllVideos([]);
      setAllArticles([]);
    }
  };

  // --- 2. O'CHIRISH FUNKSIYALARI ---
  const deleteUser = async (id) => {
    if (window.confirm("Ushbu foydalanuvchini o'chirmoqchimisiz?")) {
      try {
        await axios.delete(`https://my-backend-rx8y.onrender.com/api/users/${id}`);
        alert("✅ Foydalanuvchi o'chirildi!");
        fetchAllData();
      } catch (err) { alert("❌ Xatolik!"); }
    }
  };

  const deleteVideo = async (id) => {
    if (window.confirm("Ushbu videodarsni o'chirmoqchimisiz?")) {
      try {
        await axios.delete(`https://my-backend-rx8y.onrender.com/api/videos/${id}`);
        alert("✅ Video muvaffaqiyatli o'chirildi!");
        fetchAllData();
      } catch (err) { alert("❌ Xatolik!"); }
    }
  };

  const deleteArticle = async (id) => {
    if (window.confirm("Ushbu maqolani o'chirmoqchimisiz?")) {
      try {
        await axios.delete(`https://my-backend-rx8y.onrender.com/api/articles/${id}`);
        alert("✅ Maqola o'chirildi!");
        fetchAllData();
      } catch (err) { alert("❌ Xatolik!"); }
    }
  };

  // --- 3. MAQOLA VA VIDEO YUKLASH ---
  const handleArticleSubmit = async (e) => {
    e.preventDefault();
    if (!coverImage || !pdfFile) {
      alert("Iltimos, ham muqova rasmini, ham PDF faylni tanlang!");
      return;
    }
    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    formData.append('image', coverImage);
    formData.append('pdfFile', pdfFile);

    try {
      await axios.post('https://my-backend-rx8y.onrender.com/api/articles', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert("✅ Maqola muvaffaqiyatli yuklandi!");
      setTitle(''); setContent(''); setCoverImage(null); setPdfFile(null);
      setActiveTab('manage');
      fetchAllData();
    } catch (error) { alert("❌ Xatolik!"); }
  };

  const handleVideoSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('https://my-backend-rx8y.onrender.com/api/videos', { title: videoTitle, url: videoUrl });
      alert("Video qo'shildi!");
      setVideoTitle(''); setVideoUrl('');
      setActiveTab('manage');
      fetchAllData();
    } catch (err) { alert("Xato!"); }
  };

  return (
    <>
      <Nav />
      <div className="admin-layout">
        <div className="admin-sidebar">
          <h3>DR.MED CONTROL</h3>
          <button className={activeTab === 'users' ? 'active-btn' : ''} onClick={() => setActiveTab('users')}>
            👥 Foydalanuvchilar
          </button>
          <button className={activeTab === 'add' ? 'active-btn' : ''} onClick={() => setActiveTab('add')}>
            ✍️ Maqola Yuklash
          </button>
          <button className={`video-btn ${activeTab === 'video-add' ? 'active-btn' : ''}`} onClick={() => setActiveTab('video-add')}>
            🎥 Videodars Yuklash
          </button>
          <button className={activeTab === 'manage' ? 'active-btn' : ''} onClick={() => setActiveTab('manage')}>
            📋 Boshqarish
          </button>

        </div>

        <div className="admin-main-content">
          {activeTab === 'users' && (
            <div className="admin-container">
              <h2 className="admin-title">Ro'yxatdan o'tganlar ({users.length})</h2>
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>№</th>
                      <th>Ism</th>
                      <th>Email</th>
                      <th>Sana</th>
                      <th>Amal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user, index) => (
                      <tr key={user._id}>
                        <td>{index + 1}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{new Date(user.date).toLocaleDateString('uz-UZ')}</td>
                        <td>
                          <button className="btn-delete" onClick={() => deleteUser(user._id)}>O'chirish</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'add' && (
            <div className="admin-container">
              <h2 className="admin-title">Yangi Maqola va Fayl Yuklash</h2>
              <form className="article-form" onSubmit={handleArticleSubmit}>
                <div className="form-group">
                  <label>Maqola Sarlavhasi</label>
                  <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Sarlavhani kiriting..." required />
                </div>
                <div className="upload-section" style={{ background: '#f8f9fa', padding: '20px', borderRadius: '10px', marginBottom: '20px', border: '1px dashed #007bff' }}>
                  <div className="form-group">
                    <label><b>1. Karta uchun rasm tanlang</b></label>
                    <input type="file" accept="image/*" onChange={(e) => setCoverImage(e.target.files[0])} required />
                  </div>
                  <div className="form-group">
                    <label><b>2. "Batafsil" tugmasi uchun fayl (PDF)</b></label>
                    <input type="file" accept=".pdf" onChange={(e) => setPdfFile(e.target.files[0])} required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Qisqacha tavsif</label>
                  <textarea rows="4" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Maqola haqida..." required></textarea>
                </div>
                <button type="submit" className="btn-publish">🚀 Serverga Yuklash</button>
              </form>
            </div>
          )}

          {activeTab === 'manage' && (
            <div className="admin-container">
              <h2 className="admin-title">Yuklangan Maqolalar ({allArticles.length})</h2>
              <div className="admin-table-wrapper" style={{ marginBottom: '40px' }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>№</th>
                      <th>Sarlavha</th>
                      <th>Amal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allArticles.map((art, index) => (
                      <tr key={art._id}>
                        <td>{index + 1}</td>
                        <td>{art.title}</td>
                        <td><button className="btn-delete" onClick={() => deleteArticle(art._id)}>O'chirish</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2 className="admin-title" style={{ color: '#ff4757' }}>🎬 Yuklangan Videodarslar ({allVideos.length})</h2>
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>№</th>
                      <th>Video Nomi</th>
                      <th>Amal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allVideos.map((vid, index) => (
                      <tr key={vid._id}>
                        <td>{index + 1}</td>
                        <td>{vid.title}</td>
                        <td><button className="btn-delete" style={{ background: '#ff4757' }} onClick={() => deleteVideo(vid._id)}>O'chirish</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'video-add' && (
            <div className="admin-container">
              <div className="video-upload-card">
                <h2>🎥 Yangi Videodars Qo'shish</h2>
                <form className="article-form" onSubmit={handleVideoSubmit}>
                  <div className="form-group">
                    <input type="text" placeholder="Video nomi" value={videoTitle} onChange={e => setVideoTitle(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <input type="text" placeholder="YouTube Link" value={videoUrl} onChange={e => setVideoUrl(e.target.value)} required />
                  </div>
                  <button type="submit" className="btn-video-publish">🚀 Videoni Saytga Chiqarish</button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Admin;