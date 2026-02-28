import React, { useState } from 'react';
import './labInterpreter.css';

const LabInterpreter = () => {
  const [selectedLab, setSelectedLab] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState(null);

  const labData = {
    gemoglobin: { 
      name: "Gemoglobin", min: 120, max: 160, unit: "g/l", 
      lowAdvice: "Temirga boy mahsulotlar (go'sht, jigar, grechka) iste'mol qiling va gematologga uchrashing.",
      highAdvice: "Qon quyuqlashgan bo'lishi mumkin. Ko'proq suv iching va qon tahlilini qayta topshiring.",
      normalAdvice: "Sizda gemoglobin me'yorida. Sog'lom turmush tarzini davom ettiring!"
    },
    glyukoza: { 
      name: "Qand (Glyukoza)", min: 3.3, max: 5.5, unit: "mmol/l",
      lowAdvice: "Gipoglikemiya alomati. Shirin choy iching yoki ozroq shokolad yeng.",
      highAdvice: "Qand miqdori yuqori! Shirinlik va xamir ovqatlarni cheklang, endokrinologga ko'rining.",
      normalAdvice: "Ajoyib, qondagi qand miqdori ideal holatda."
    },
    xolesterin: { 
      name: "Umumiy Xolesterin", min: 3.1, max: 5.2, unit: "mmol/l",
      lowAdvice: "Xolesterin juda past. Ratsionga foydali yog'larni (yong'oq, baliq) qo'shing.",
      highAdvice: "Yog'li ovqatlarni kamaytiring. Bu ko'rsatkich tomirlarda tiqinlar hosil qilishi mumkin.",
      normalAdvice: "Yurak va qon tomirlaringiz uchun xolesterin miqdori xavfsiz."
    },
    alt: { 
      name: "ALT (Jigar fermenti)", min: 0, max: 41, unit: "U/L",
      lowAdvice: "Past ko'rsatkich xavfli emas, lekin umumiy holatga e'tibor bering.",
      highAdvice: "Jigarga yuklama tushmoqda. Parhez qiling va shifokor bilan maslahatlashing.",
      normalAdvice: "Jigar faoliyati yaxshi holatda."
    },
    ast: { 
      name: "AST (Jigar va Yurak)", min: 0, max: 40, unit: "U/L",
      lowAdvice: "Natija pastligi xavotirli emas.",
      highAdvice: "Jigar yoki yurak mushaklarida muammo bo'lishi mumkin. Tekshiruvdan o'ting.",
      normalAdvice: "Natijangiz me'yorida."
    },
    kreatinin: { 
      name: "Kreatinin (Buyrak)", min: 62, max: 115, unit: "mkmol/l",
      lowAdvice: "Mushak massasi kamligida yoki qattiq parhezda past bo'lishi mumkin.",
      highAdvice: "Buyraklar ishlashi sekinlashgan bo'lishi mumkin. Tuzni kamaytiring va urologga boring.",
      normalAdvice: "Buyraklaringiz qonni yaxshi filtrlamoqda."
    },
    vitaminD: { 
      name: "Vitamin D", min: 30, max: 100, unit: "ng/ml",
      lowAdvice: "Vitamin D yetishmovchiligi. Quyoshda ko'proq bo'ling yoki dori shaklida qabul qiling.",
      highAdvice: "Me'yordan ortiqcha. Vitamin qabul qilishni to'xtating.",
      normalAdvice: "Immun tizimingiz uchun Vitamin D miqdori yetarli."
    }
  };

  const handleCheck = () => {
    if (selectedLab && inputValue) {
      const data = labData[selectedLab];
      const val = parseFloat(inputValue);
      let status = "";
      let colorClass = "";
      let advice = "";
      
      // Progress bar uchun foiz hisobi
      let percent = ((val / (data.max * 1.5)) * 100);
      if (percent > 100) percent = 100;
      if (percent < 5) percent = 5;

      if (val < data.min) {
        status = "Me'yordan past";
        colorClass = "low";
        advice = data.lowAdvice;
      } else if (val > data.max) {
        status = "Me'yordan baland";
        colorClass = "high";
        advice = data.highAdvice;
      } else {
        status = "Me'yorida";
        colorClass = "normal";
        advice = data.normalAdvice;
      }

      setResult({ status, colorClass, advice, percent, details: data });
    }
  };

  return (
    <div className="module-content">
      <div className="module-header">
        <h2>🧪 Laboratoriya Tarjimoni</h2>
        <p>Analiz natijalaringizni kiriting va izohli maslahat oling</p>
      </div>

      <div className="lab-card">
        <div className="input-group">
          <label>Analiz turi:</label>
          <select className="input-field" onChange={(e) => {setSelectedLab(e.target.value); setResult(null);}}>
            <option value="">-- Tanlang --</option>
            {Object.entries(labData).map(([key, val]) => (
              <option key={key} value={key}>{val.name}</option>
            ))}
          </select>
        </div>

        {selectedLab && (
          <div className="input-group animate-in">
            <label>Natijangizni kiriting ({labData[selectedLab].unit}):</label>
            <input 
              type="number" 
              className="input-field" 
              placeholder="Masalan: 135" 
              onChange={(e) => setInputValue(e.target.value)} 
            />
            <button className="calc-main-btn" onClick={handleCheck}>Tekshirish</button>
          </div>
        )}

        {result && (
          <div className={`lab-result-box ${result.colorClass}`}>
            <div className="res-status">{result.status}</div>
            
            <div className="gauge-container">
               <div className="gauge-labels">
                 <span>{result.details.min}</span>
                 <span>Me'yor</span>
                 <span>{result.details.max}</span>
               </div>
               <div className="gauge-bar">
                 <div className="gauge-indicator" style={{ left: `${result.percent}%` }}></div>
               </div>
            </div>

            <div className="advice-box">
              <strong>💡 Tibbiy maslahat:</strong>
              <p>{result.advice}</p>
            </div>
            <div className="res-unit-info">
              O'lchov birligi: {result.details.unit}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LabInterpreter;