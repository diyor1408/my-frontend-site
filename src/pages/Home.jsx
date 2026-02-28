import React from 'react'
import Nav from '../components/Nav'
import './home.css';
import hero from '../images/hero.png';
import hero2 from '../images/hero2.png';
import hero3 from '../images/hero3.png';
// ... boshqa importlar
import TelegramChannel from '../components/TelegramChannel';


const Home = () => {
  return (
    <>
      <Nav />

      <main className="home">

        {/* HERO */}
        <section className="hero">
          <div className="hero-content">
            <h1>Tez tibbiy yordam bilim platformasi</h1>
            <p>
              Shifokorlar tomonidan tayyorlangan ishonchli maqolalar, videodarslar va o‘quv materiallari.
              DR.MED — bu tibbiyot talabalaridan tortib amaliyotdagi mutaxassislargacha bo‘lgan barcha uchun mo‘ljallangan bilim platformasi. Bu yerda siz kasalliklar, davolash usullari va zamonaviy tibbiy yondashuvlar haqida aniq va ishonchli ma’lumotlarga ega bo‘lasiz.
            </p>
          </div>
          <div className="hero-image">
            <img src={hero} alt="Hero" />
          </div>
        </section>
        <TelegramChannel />
        <section className='hero_two'>
          <div className="hero_two_image">
            <img src={hero2} alt="hero2" />
          </div>
          <div className='hero_two_content'>
            <h1>Tez va ishonchli tibbiy bilimlar siz bilan.</h1>
            <p>Maqolalarimizni o‘rganib, bilimlaringizni kengaytiring.</p>
            <button className='btn_art'>O‘rganish</button>
          </div>
        </section>
        <br />
        <aside className='video'>

        </aside>
        <br />
        <section className='hero_three'>
          <div className='hero_three_content'>
            <h1>Tez yordam bilimlari sizning qo‘lingizda.</h1>
            <p>Shoshilinch yordamni to‘g‘ri ko‘rsatish hayotni saqlaydi. Bizning kitobimiz bilan bilimlaringizni mustahkamlang</p>
            <button className='btn_art'>Kitob haqida</button>
          </div>
          <div className="hero_three_image">
            <img src={hero3} alt="hero2" />
          </div>
        </section>
      </main>
    </>
  )
}

export default Home

