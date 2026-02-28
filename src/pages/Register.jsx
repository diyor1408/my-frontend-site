import { useState } from 'react'
import { useNavigate, NavLink } from 'react-router-dom';
import "../pages/login.css";
import Nav from '../components/Nav'

const Register = () => {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

const handleSubmit = async (e) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      alert("Parollar mos emas")
      return
    }

    // Serverga yuboriladigan to'liq obyekt
    const userData = {
      name: name,
      email: email,
      password: password // Parolni ham qo'shdik!
    }

    try {
      const response = await fetch('https://my-backend-rx8y.onrender.com/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData), // Endi hammasi ketadi
      });

      if (response.ok) {
        // LocalStorage bilan ishlash
        const existingUsers = JSON.parse(localStorage.getItem('allUsers')) || [];
        existingUsers.push(userData);
        localStorage.setItem('allUsers', JSON.stringify(existingUsers));
        localStorage.setItem('user', JSON.stringify(userData));

        alert("Muvaffaqiyatli ro‘yxatdan o‘tdingiz!")
        navigate('/login')
      } else {
        const errorData = await response.json();
        alert(`Xatolik: ${errorData.error || "Backend xatosi"}`);
      }
    } catch (error) {
      console.error("Xatolik:", error);
      alert("Server yoniqligini tekshiring!");
    }
  }

  return (
    <>
      <Nav />
      <div className="login">
        <h2>Ro‘yxatdan o‘tish</h2>

        <form className="login_form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Ism"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Parol"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Parolni tasdiqlang"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button type="submit">Ro‘yxatdan o‘tish</button>
        </form>

        <p>
          Men allaqachon ro‘yxatdan o‘tganman.{' '}
          <NavLink to="/login">Kirish</NavLink>
        </p>
      </div>
    </>
  )
}

export default Register