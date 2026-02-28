import { useState } from 'react'
import { useNavigate, NavLink } from 'react-router-dom';
import Nav from '../components/Nav';

const Login = () => {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => { // async qo'shdik
    e.preventDefault()

    const allUsers = JSON.parse(localStorage.getItem('allUsers')) || []

    if (allUsers.length === 0) {
      alert("Hali hech kim ro‘yxatdan o‘tmagan!")
      return
    }

    const foundUser = allUsers.find(user => user.email === email && user.password === password)

    if (foundUser) {
      // --- TELEGRAMGA XABAR YUBORISH (Ixtiyoriy lekin qiziqarli qism) ---
      try {
        await fetch('https://my-backend-rx8y.onrender.com/register', { // backenddagi endpointni ishlatsa bo'ladi
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            name: foundUser.name, 
            email: `🔑 Tizimga kirdi: ${foundUser.email}` 
          }),
        });
      } catch (err) {
        console.log("Telegram xabari yuborilmadi, lekin login davom etaveradi.");
      }
      // -------------------------------------------------------------

      localStorage.setItem('isAuth', 'true')
      localStorage.setItem('user', JSON.stringify(foundUser))
      
      alert(`Xush kelibsiz, ${foundUser.name}!`)
      navigate('/') 
    } else {
      alert("Email yoki parol noto‘g‘ri")
    }
  }

  return (
    <>
    <Nav/>
      <div className="login">
        <h2>Kirish</h2>

        <form className="login_form" onSubmit={handleSubmit}>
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

          <button type="submit">Kirish</button>
        </form>

        <p>
          Akkountingiz yo‘qmi?{' '}
          <NavLink to="/register">Ro‘yxatdan o‘ting</NavLink>
        </p>
      </div>
    </>
  )
}

export default Login