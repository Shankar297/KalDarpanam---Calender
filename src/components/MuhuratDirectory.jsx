import React, { useState } from 'react';
import { Sun, Heart, Home, Car, Briefcase, Calendar, Info } from 'lucide-react';
import { useCalendarStore } from '../store/useCalendarStore';

const MARRIAGE_MUHURATS_2027 = [
  "2027-01-17", "2027-01-18", "2027-01-19", "2027-01-21", "2027-01-23", "2027-01-24", "2027-01-25", "2027-01-26", "2027-01-30",
  "2027-02-03", "2027-02-05", "2027-02-08", "2027-02-09", "2027-02-10", "2027-02-11", "2027-02-14", "2027-02-15", "2027-02-17", "2027-02-18", "2027-02-19", "2027-02-21", "2027-02-23", "2027-02-24",
  "2027-03-01", "2027-03-02", "2027-03-03", "2027-03-04", "2027-03-07", "2027-03-08", "2027-03-11", "2027-03-12", "2027-03-13",
  "2027-04-14", "2027-04-16", "2027-04-17", "2027-04-18", "2027-04-19", "2027-04-20", "2027-04-21", "2027-04-22", "2027-04-23", "2027-04-25", "2027-04-26", "2027-04-29", "2027-04-30",
  "2027-05-02", "2027-05-03", "2027-05-04", "2027-05-05", "2027-05-06", "2027-05-08", "2027-05-09", "2027-05-10", "2027-05-12", "2027-05-13", "2027-05-14", "2027-05-15", "2027-05-16", "2027-05-17", "2027-05-22", "2027-05-23", "2027-05-24", "2027-05-25", "2027-05-26",
  "2027-06-01", "2027-06-02", "2027-06-04", "2027-06-05", "2027-06-06", "2027-06-07", "2027-06-08", "2027-06-10", "2027-06-12", "2027-06-13", "2027-06-14", "2027-06-15", "2027-06-18", "2027-06-20", "2027-06-21", "2027-06-22", "2027-06-26", "2027-06-27", "2027-06-28", "2027-06-30",
  "2027-07-01", "2027-07-02", "2027-07-03", "2027-07-05", "2027-07-06", "2027-07-07", "2027-07-08", "2027-07-10", "2027-07-11", "2027-07-12", "2027-07-14",
  "2027-11-10", "2027-11-11", "2027-11-12", "2027-11-13", "2027-11-14", "2027-11-18", "2027-11-19", "2027-11-20", "2027-11-21", "2027-11-22", "2027-11-25", "2027-11-26", "2027-11-28", "2027-11-29", "2027-11-30",
  "2027-12-01", "2027-12-04", "2027-12-05", "2027-12-06", "2027-12-07", "2027-12-08", "2027-12-11", "2027-12-12", "2027-12-13"
];

export const MuhuratDirectory = () => {
  const { language, datasetMap, dataset } = useCalendarStore();
  const [activeCategory, setActiveCategory] = useState('vivah');

  const categories = [
    { id: 'vivah', icon: Heart, label_mr: 'विवाह मुहूर्त 2027', label_hi: 'विवाह मुहूर्त 2027', label_en: 'Marriage 2027' },
    { id: 'vastu', icon: Home, label_mr: 'वास्तू / गृहप्रवेश', label_hi: 'गृह प्रवेश', label_en: 'Griha Pravesh' },
    { id: 'vehicle', icon: Car, label_mr: 'वाहन खरेदी', label_hi: 'वाहन खरीद', label_en: 'Vehicle Purchase' },
    { id: 'business', icon: Briefcase, label_mr: 'व्यापार प्रारंभ', label_hi: 'व्यापार आरंभ', label_en: 'Business Start' }
  ];

  // If vivah category active, fetch exact curated 2027 marriage dates
  let displayItems = [];
  if (activeCategory === 'vivah') {
    displayItems = MARRIAGE_MUHURATS_2027.map(dateStr => {
      return datasetMap[dateStr] || {
        date: dateStr,
        weekday: '',
        tithi: 'शुभ मुहूर्त दिवस',
        nakshatra: '',
        abhijit_muhurat: '12:00 - 12:45'
      };
    });
  } else {
    // Standard Shukla Paksha auspicious Tithis fallback
    displayItems = dataset.filter((d) => {
      if (!d.tithi) return false;
      const isShukla = d.paksha?.includes('शुक्ल') || d.paksha?.includes('Shukla');
      const isAuspiciousTithi = ['द्वितीया', 'तृतीया', 'पंचमी', 'सप्तमी', 'दशमी', 'एकादशी', 'त्रयोदशी', 'Dwitiya', 'Tritiya', 'Panchami', 'Saptami', 'Dashami', 'Ekadashi'].some(t => d.tithi.includes(t));
      return isShukla && isAuspiciousTithi;
    }).slice(0, 25);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Category Filter Pills */}
      <div className="flex items-center space-x-2 md:space-x-3 overflow-x-auto no-scrollbar pb-2">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          const label = language === 'mr' ? cat.label_mr : language === 'hi' ? cat.label_hi : cat.label_en;

          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs md:text-sm font-bold transition ${
                isActive
                  ? 'bg-[var(--primary-color)] text-white shadow-lg scale-105'
                  : 'bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {activeCategory === 'vivah' && (
        <div className="p-3.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-2xl text-xs md:text-sm text-amber-900 dark:text-amber-200 flex items-center space-x-2">
          <Info className="w-5 h-5 flex-shrink-0 text-amber-600" />
          <span>
            {language === 'mr'
              ? 'टीप: १५ जुलै ते ०९ नोव्हेंबर २०२७ दरम्यान चातुर्मास असल्याने कोणतेही विवाह शुभ मुहूर्त नाहीत.'
              : 'Note: Chaturmas runs from 15 July to 09 November 2027 (No Marriage Muhurats).'
            }
          </span>
        </div>
      )}

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {displayItems.map((item, idx) => (
          <div
            key={idx}
            className="bg-[var(--bg-card)] border border-[var(--border-color)] p-4 rounded-2xl shadow-sm hover:shadow-md transition flex items-center justify-between"
          >
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-xs font-extrabold text-[var(--primary-color)]">
                <Calendar className="w-3.5 h-3.5" />
                <span>{item.date} {item.weekday ? `(${item.weekday})` : ''}</span>
              </div>
              <div className="text-sm font-bold text-[var(--text-primary)]">
                {item.tithi} {item.nakshatra ? `• ${item.nakshatra}` : ''}
              </div>
              <div className="text-xs text-[var(--text-muted)]">
                अभिजित मुहूर्त: {item.abhijit_muhurat || '12:00 - 12:45'}
              </div>
            </div>

            <div className="px-3 py-1 bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-black rounded-xl">
              {language === 'mr' ? 'शुभ विवाह दिवस' : 'Shubh Vivah'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
