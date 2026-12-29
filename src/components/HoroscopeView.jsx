import React, { useState } from 'react';
import { HeartPulse, Sparkles, BookOpen } from 'lucide-react';
import { useCalendarStore } from '../store/useCalendarStore';

export const HoroscopeView = () => {
  const { language } = useCalendarStore();
  const [selectedRashi, setSelectedRashi] = useState(0);

  const rashis = [
    { name_mr: "मेष", name_hi: "मेष", name_en: "Aries", icon: "♈", pred_mr: "नवीन व्यावसायिक संधी मिळतील. आरोग्याची काळजी घ्या. आर्थिक लाभ संभवतो." },
    { name_mr: "वृषभ", name_hi: "वृषभ", name_en: "Taurus", icon: "♉", pred_mr: "कुटुंबात आनंदाचे वातावरण राहील. प्रलंबित कामे पूर्ण होतील." },
    { name_mr: "मिथुन", name_hi: "मिथुन", name_en: "Gemini", icon: "♊", pred_mr: "विद्यार्थ्यांसाठी उत्तम काळ. प्रवासाचे योग आहेत." },
    { name_mr: "कर्क", name_hi: "कर्क", name_en: "Cancer", icon: "♋", pred_mr: "मानसिक समाधान लाभेल. नवीन गुंतवणुकीसाठी चांगला दिवस." },
    { name_mr: "सिंह", name_hi: "सिंह", name_en: "Leo", icon: "♌", pred_mr: "कामाच्या ठिकाणी कौतुक होईल. आत्मविश्वास वाढेल." },
    { name_mr: "कन्या", name_hi: "कन्या", name_en: "Virgo", icon: "♍", pred_mr: "आरोग्याकडे दुर्लक्ष करू नका. कौटुंबिक सहकार्य लाभेल." },
    { name_mr: "तूळ", name_hi: "तुला", name_en: "Libra", icon: "♎", pred_mr: "व्यापारात वृद्धी होईल. नवीन मित्र बनतील." },
    { name_mr: "वृश्चिक", name_hi: "वृश्चिक", name_en: "Scorpio", icon: "♏", pred_mr: "संयम ठेवा. अचानक धनलाभाची शक्यता आहे." },
    { name_mr: "धनु", name_hi: "धनु", name_en: "Sagittarius", icon: "♐", pred_mr: "धर्मिक कार्यात आवड वाढेल. कुटुंबासोबत चांगला वेळ घालवाल." },
    { name_mr: "मकर", name_hi: "मकर", name_en: "Capricorn", icon: "♑", pred_mr: "कष्टाचे फळ मिळेल. नोकरीत प्रगतीचे योग आहेत." },
    { name_mr: "कुंभ", name_hi: "कुंभ", name_en: "Aquarius", icon: "♒", pred_mr: "नवीन योजना यशस्वी होतील. मित्रपरिवाराचे सहकार्य मिळेल." },
    { name_mr: "मीन", name_hi: "मीन", name_en: "Pisces", icon: "♓", pred_mr: "शांतता व समाधान लाभेल. अध्यात्मिक प्रगती होईल." }
  ];

  const currentRashi = rashis[selectedRashi];

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3 bg-gradient-to-r from-amber-600 to-amber-500 text-white p-4 rounded-2xl shadow-lg">
        <Sparkles className="w-6 h-6 flex-shrink-0" />
        <div>
          <h2 className="text-xl font-bold font-devanagari">
            {language === 'mr' ? 'मासिक राशिभविष्य व आरोग्य सल्ला' : 'Horoscope & Health Tips'}
          </h2>
          <p className="text-xs opacity-90">
            {language === 'mr' ? '१२ राशींचे भविष्य व ऋतुमानानुसार आरोग्य मार्गदर्शन' : 'Monthly Horoscope & Ayurvedic Seasonal Health Guide'}
          </p>
        </div>
      </div>

      {/* 12 Rashi Selection Bar */}
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-12 gap-2">
        {rashis.map((r, idx) => {
          const isSel = selectedRashi === idx;
          const rName = language === 'mr' ? r.name_mr : language === 'hi' ? r.name_hi : r.name_en;

          return (
            <button
              key={idx}
              onClick={() => setSelectedRashi(idx)}
              className={`p-2 rounded-xl text-center border transition flex flex-col items-center justify-center ${
                isSel
                  ? 'bg-[var(--primary-color)] text-white border-[var(--primary-color)] shadow-md scale-105'
                  : 'bg-[var(--bg-card)] border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--primary-color)]'
              }`}
            >
              <span className="text-lg">{r.icon}</span>
              <span className="text-[10px] md:text-xs font-bold mt-0.5 truncate">{rName}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Rashi Prediction Card */}
      <div className="bg-[var(--bg-card)] border border-[var(--border-color)] p-6 rounded-3xl shadow-sm space-y-3">
        <div className="flex items-center space-x-3 text-xl font-black text-[var(--primary-color)]">
          <span className="text-3xl">{currentRashi.icon}</span>
          <span>{language === 'mr' ? currentRashi.name_mr : currentRashi.name_hi} (Horoscope)</span>
        </div>

        <p className="text-sm md:text-base text-[var(--text-primary)] leading-relaxed font-medium">
          {currentRashi.pred_mr}
        </p>
      </div>

      {/* Seasonal Health & Ayurveda Advice (Kalnirnay Style) */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-5 rounded-3xl space-y-3">
        <div className="flex items-center space-x-2 text-sm font-black text-[var(--primary-color)] uppercase tracking-wider">
          <HeartPulse className="w-5 h-5 text-red-500" />
          <span>{language === 'mr' ? 'ऋतुमानानुसार आरोग्य सल्ला (Ayurvedic Tips)' : 'Seasonal Health Tips'}</span>
        </div>

        <ul className="space-y-2 text-xs md:text-sm text-[var(--text-primary)] font-medium list-disc list-inside">
          <li>पावसाळ्यात उकळलेले पाणी प्यावे व पचनशक्ती उत्तम राहण्यासाठी सुंठ पाणी प्यावे.</li>
          <li>सूर्योदयापूर्वी उठून प्राणायाम व सूर्यनमस्कार आरोग्यासाठी अत्यंत हितकारक आहेत.</li>
          <li>मोसमी आजारांपासून संरक्षणासाठी हळदीचे दूध व तुळशीचा काढा घ्यावा.</li>
        </ul>
      </div>
    </div>
  );
};
