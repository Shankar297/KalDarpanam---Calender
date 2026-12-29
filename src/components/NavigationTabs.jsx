import React from 'react';
import { Calendar, Compass, Star, Sun, HeartPulse, Smartphone } from 'lucide-react';
import { useCalendarStore } from '../store/useCalendarStore';

export const NavigationTabs = () => {
  const { activeTab, setActiveTab, language } = useCalendarStore();

  const tabs = [
    {
      id: 'grid',
      icon: Calendar,
      label_mr: 'मासिक कॅलेंडर',
      label_hi: 'मासिक कैलेंडर',
      label_en: 'Monthly Grid'
    },
    {
      id: 'day',
      icon: Compass,
      label_mr: 'दैनिक पंचांग',
      label_hi: 'दैनिक पंचांग',
      label_en: 'Daily Panchang'
    },
    {
      id: 'widget',
      icon: Smartphone,
      label_mr: 'विजेट (Widget)',
      label_hi: 'विजेट (Widget)',
      label_en: 'Mobile Widget'
    },
    {
      id: 'muhurats',
      icon: Sun,
      label_mr: 'शुभ मुहूर्त',
      label_hi: 'शुभ मुहूर्त',
      label_en: 'Shubh Muhurat'
    },
    {
      id: 'festivals',
      icon: Star,
      label_mr: 'सण व सुट्ट्या',
      label_hi: 'त्योहार व छुट्टियां',
      label_en: 'Festivals'
    },
    {
      id: 'horoscope',
      icon: HeartPulse,
      label_mr: 'राशिभविष्य व आरोग्य',
      label_hi: 'राशिफल व आरोग्य',
      label_en: 'Horoscope'
    }
  ];

  return (
    <div className="bg-[var(--bg-card)] border-b border-[var(--border-color)] px-4 py-2">
      <div className="max-w-7xl mx-auto flex items-center justify-center sm:justify-start space-x-2 md:space-x-4 overflow-x-auto no-scrollbar">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          const label = language === 'mr' ? t.label_mr : language === 'hi' ? t.label_hi : t.label_en;

          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs md:text-sm font-bold transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-[var(--primary-color)] text-white shadow-md scale-105'
                  : 'text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
