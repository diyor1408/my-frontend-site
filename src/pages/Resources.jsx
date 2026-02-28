import React, { useState } from 'react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import MedicalCalculator from '../components/MedicalCalculator';
import './resources.css';
import LabInterpreter from '../components/LabInterpreter';
import BodyMap from '../components/BodyMap';
import MedicalDictionary from './MedicalDictionary';
import Map from '../components/Map'

const Resources = () => {
  const [activeModule, setActiveModule] = useState('menu');

  const modules = [
    { id: 'calc', title: 'Kalkulyatorlar', icon: '🧮', color: '#3498db' },
    { id: 'lab', title: 'Laboratoriya', icon: '🧪', color: '#e74c3c' },
    { id: 'body', title: 'Tana xaritasi', icon: '👤', color: '#2ecc71' },
    { id: 'dict', title: 'Lugʻat', icon: '📖', color: '#f1c40f' },
    { id: 'map', title: 'Xarita', icon: '📍', color: '#9b59b6' }
  ];

  return (
    <>
      <Nav />
      <div className="resources-wrapper">
        <div className="container">
          
          {activeModule === 'menu' ? (
            <div className="res-menu-grid">
              <div className="res-title">
                <h1>Tibbiy Resurslar</h1>
                <p>O'zingizga kerakli bo'limni tanlang</p>
              </div>
              <div className="modules-list">
                {modules.map(m => (
                  <div key={m.id} className="mod-card" onClick={() => setActiveModule(m.id)}>
                    <div className="mod-icon" style={{background: m.color}}>{m.icon}</div>
                    <h3>{m.title}</h3>
                    <span>Batafsil →</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="active-module-view">
              <button className="back-btn" onClick={() => setActiveModule('menu')}>
                ← Menyuga qaytish
              </button>
              
              {/* Dinamik komponentlar */}
              {activeModule === 'calc' && <MedicalCalculator />}
              {activeModule === 'lab' && <LabInterpreter/>}
              {activeModule === 'body' && <BodyMap/>}
              {activeModule === 'dict' && <MedicalDictionary/>}
              {activeModule === 'map' && <Map/>}
            </div>
          )}

        </div>
      </div>
      <Footer />
    </>
  );
};

export default Resources;