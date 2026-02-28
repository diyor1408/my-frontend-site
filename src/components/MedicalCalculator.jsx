import React, { useState } from 'react';
import './medicalCalculator.css';

const MedicalCalculator = () => {
  const [activeTab, setActiveTab] = useState('bmi'); // bmi, water, ideal
  
  // BMI states
  const [bmiData, setBmiData] = useState({ weight: '', height: '' });
  const [bmiResult, setBmiResult] = useState(null);

  // Water states
  const [waterWeight, setWaterWeight] = useState('');
  const [waterResult, setWaterResult] = useState(null);

  // Ideal Weight states
  const [idealHeight, setIdealHeight] = useState('');
  const [gender, setGender] = useState('male');
  const [idealResult, setIdealResult] = useState(null);

  // --- HISOB-KITOB FUNKSIYALARI ---
  const calcBMI = () => {
    const { weight, height } = bmiData;
    if (weight && height) {
      const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
      let status = bmi < 18.5 ? "Vazn yetishmovchiligi" : 
                   bmi < 25 ? "Normal vazn" : 
                   bmi < 30 ? "Ortiqcha vazn" : "Semizlik";
      setBmiResult({ score: bmi, text: status });
    }
  };

  const calcWater = () => {
    if (waterWeight) {
      const water = (waterWeight * 0.033).toFixed(1);
      setWaterResult(water);
    }
  };

  const calcIdeal = () => {
    if (idealHeight) {
      const inch = idealHeight / 2.54;
      let ideal = gender === 'male' 
        ? 50 + 2.3 * (inch - 60) 
        : 45.5 + 2.3 * (inch - 60);
      setIdealResult(ideal.toFixed(1));
    }
  };

  return (
    <div className="module-content">
      <div className="module-header">
        <h2>🧮 Tibbiy Kalkulyatorlar</h2>
        <p>Sog'lig'ingizni aniq raqamlarda tekshiring</p>
      </div>

      {/* TABLAR (ALMASHTIRGICH) */}
      <div className="calc-tabs">
        <button className={activeTab === 'bmi' ? 'active' : ''} onClick={() => setActiveTab('bmi')}>BMI</button>
        <button className={activeTab === 'water' ? 'active' : ''} onClick={() => setActiveTab('water')}>Suv</button>
        <button className={activeTab === 'ideal' ? 'active' : ''} onClick={() => setActiveTab('ideal')}>Ideal Vazn</button>
      </div>

      <div className="calc-card">
        {/* BMI SECTION */}
        {activeTab === 'bmi' && (
          <div className="tab-body">
            <h3>Tana vazni indeksi (BMI)</h3>
            <div className="input-group">
              <input type="number" placeholder="Vazn (kg)" onChange={(e) => setBmiData({...bmiData, weight: e.target.value})} />
              <input type="number" placeholder="Bo'y (cm)" onChange={(e) => setBmiData({...bmiData, height: e.target.value})} />
            </div>
            <button className="calc-main-btn" onClick={calcBMI}>Hisoblash</button>
            {bmiResult && (
              <div className="result-area">
                <h4>{bmiResult.score}</h4>
                <p>{bmiResult.text}</p>
              </div>
            )}
          </div>
        )}

        {/* WATER SECTION */}
        {activeTab === 'water' && (
          <div className="tab-body">
            <h3>Kunlik suv miqdori</h3>
            <div className="input-group">
              <input type="number" placeholder="Vazningiz (kg)" onChange={(e) => setWaterWeight(e.target.value)} />
            </div>
            <button className="calc-main-btn" onClick={calcWater}>Hisoblash</button>
            {waterResult && (
              <div className="result-area water">
                <h4>{waterResult} Litr</h4>
                <p>Siz uchun kunlik suv normasi</p>
              </div>
            )}
          </div>
        )}

        {/* IDEAL WEIGHT SECTION */}
        {activeTab === 'ideal' && (
          <div className="tab-body">
            <h3>Ideal vazningizni aniqlang</h3>
            <div className="input-group">
              <select onChange={(e) => setGender(e.target.value)} className="input-field">
                <option value="male">Erkak</option>
                <option value="female">Ayol</option>
              </select>
              <input type="number" placeholder="Bo'y (cm)" onChange={(e) => setIdealHeight(e.target.value)} />
            </div>
            <button className="calc-main-btn" onClick={calcIdeal}>Hisoblash</button>
            {idealResult && (
              <div className="result-area ideal">
                <h4>{idealResult} kg</h4>
                <p>Siz uchun tavsiya etilgan ideal vazn</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicalCalculator;