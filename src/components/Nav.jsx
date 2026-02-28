import React, { useState } from 'react'
import { NavLink, useNavigate, Link } from 'react-router-dom' // Link ni shu yerga qo'shdik
import { useTranslation } from 'react-i18next'
import logo from '../images/logo.png'
import icon1 from '../images/icon1.svg'
import '../components/nav.css';

const Nav = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()

  const isAuth = localStorage.getItem('isAuth') === 'true'
  const user = JSON.parse(localStorage.getItem('user')); // Userni olyapmiz

  const changeLang = (lng) => {
    i18n.changeLanguage(lng)
    localStorage.setItem('lang', lng)
  }

  const handleLogout = () => {
    localStorage.removeItem('isAuth')
    localStorage.removeItem('user') // Logout bo'lganda userni ham tozalaymiz
    navigate('/login')
  }

  return (
    <nav>
      <div className="navbar">
        {/* LEFT */}
        <div className="nav_left">
          <div className="nav_logo">
            <img src={logo} alt="logo" />
          </div>
          <div className="nav_name">
            <h1>DR.MED</h1>
          </div>
          <div className="burger" onClick={() => setMenuOpen(!menuOpen)}>
            &#9776;
          </div>
        </div>

        {/* RIGHT */}
        <div className={`nav_right ${menuOpen ? 'active' : ''}`}>
          
          {/* 👇 ADMIN TUGMASI ENDI RETURN ICHIDA VA TO'G'RI JOYDA */}
          {user && user.email === 'admin@dr-med.uz' && (
            <Link className='admin' to="/admin" >
               ADMIN PANEL
            </Link>
          )}

          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
            {t('home')}
          </NavLink>

          <div className="nav_right_one">
            <span onClick={() => setDropdownOpen(!dropdownOpen)}>
              {t('platform')}
              <img src={icon1} alt="" className={dropdownOpen ? 'rotate' : ''} />
            </span>

            {dropdownOpen && (
              <div className="dropdown-menu">
                <NavLink to="/articles" onClick={() => setDropdownOpen(false)}>{t('articles')}</NavLink>
                <NavLink to="/videos" onClick={() => setDropdownOpen(false)}>{t('videos')}</NavLink>
                <NavLink to="/books" onClick={() => setDropdownOpen(false)}>{t('books')}</NavLink>
                <NavLink to="/resources" onClick={() => setDropdownOpen(false)}>{t('resources')}</NavLink>
                <NavLink to="/drugs" onClick={() => setDropdownOpen(false)}>{t('drugs')}</NavLink>
                <NavLink to="/courses" onClick={() => setDropdownOpen(false)}>{t('courses')}</NavLink>
              </div>
            )}
          </div>

          <NavLink to="/contacts" className={({ isActive }) => isActive ? 'active' : ''}>
            {t('contacts')}
          </NavLink>

          <div className="lang_selector">
            <span onClick={() => changeLang('uz')} className={i18n.language === 'uz' ? 'active' : ''}>UZ</span>
            <span onClick={() => changeLang('en')} className={i18n.language === 'en' ? 'active' : ''}>EN</span>
            <span onClick={() => changeLang('ru')} className={i18n.language === 'ru' ? 'active' : ''}>RU</span>
          </div>

          <div className="auth-wrapper">
            {isAuth ? (
              <button onClick={handleLogout} className="auth-btn logout">
                {t('logout')}
              </button>
            ) : (
              <NavLink to="/login" className="auth-btn">
                {t('login')}
              </NavLink>
            )}
          </div>

        </div>
      </div>
    </nav>
  )
}

export default Nav