import React from 'react';
import {
  X,
  Sun,
  Moon,
  Clock,
  Calendar as CalendarIcon,
  Sparkles,
  ShieldAlert,
  Award,
  BookOpen
} from 'lucide-react';
import { useCalendarStore } from '../store/useCalendarStore';
import { formatNum } from '../utils/numberUtils';

export const DayDetailModal = ({ record, onClose }) => {
  const { language, useDevanagariDigits } = useCalendarStore();

  if (!record) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 md:p-6 animate-fadeIn">
      <div className="bg-[var(--bg-card)] border border-[var(--border-color)] w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl p-4 md:p-6 space-y-6">
        
        {/* Modal Top Header */}
        <div className="flex items-start justify-between border-b border-[var(--border-color)]/60 pb-4">
          <div>
            <div className="flex items-center space-x-2 text-xs md:text-sm font-bold text-[var(--primary-color)]">
              <CalendarIcon className="w-4 h-4" />
              <span>{record.shaka_samvat}</span>
              <span>•</span>
              <span>{record.masa} {record.paksha}</span>
            </div>

            <h2 className="text-2xl md:text-3xl font-black font-devanagari text-[var(--text-primary)] mt-1">
              {record.date} ({record.weekday})
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[var(--bg-secondary)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Festival & Special Day Alert Banner */}
        {record.festival && record.festival.length > 0 && (
          <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-2xl p-3.5 shadow-md flex items-center space-x-3">
            <Sparkles className="w-6 h-6 flex-shrink-0" />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider opacity-90">
                {language === 'mr' ? 'विशेष सण व उत्सव' : language === 'hi' ? 'विशेष त्योहार' : 'Festival Observance'}
              </div>
              <div className="text-base md:text-lg font-black">
                {record.festival.join(', ')}
              </div>
            </div>
          </div>
        )}

        {/* 1. Core Panchang Elements Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="p-3 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)]">
            <div className="text-[10px] md:text-xs font-bold text-[var(--text-muted)]">तिथि (Tithi)</div>
            <div className="text-sm md:text-base font-extrabold text-[var(--primary-color)] mt-0.5">
              {record.tithi}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)]">
            <div className="text-[10px] md:text-xs font-bold text-[var(--text-muted)]">नक्षत्र (Nakshatra)</div>
            <div className="text-sm md:text-base font-extrabold text-[var(--primary-color)] mt-0.5">
              {record.nakshatra}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)]">
            <div className="text-[10px] md:text-xs font-bold text-[var(--text-muted)]">योग (Yoga)</div>
            <div className="text-sm md:text-base font-extrabold text-[var(--text-primary)] mt-0.5">
              {record.yoga}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)]">
            <div className="text-[10px] md:text-xs font-bold text-[var(--text-muted)]">करण (Karana)</div>
            <div className="text-sm md:text-base font-extrabold text-[var(--text-primary)] mt-0.5">
              {record.karana}
            </div>
          </div>
        </div>

        {/* 2. Solar & Lunar Horizon Timings */}
        <div className="space-y-2">
          <h3 className="text-xs md:text-sm font-bold text-[var(--text-muted)] uppercase tracking-wider flex items-center space-x-1.5">
            <Sun className="w-4 h-4 text-amber-500" />
            <span>{language === 'mr' ? 'सूर्य व चंद्र वेळ' : 'Sun & Moon Timings'}</span>
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
              <div className="text-xs text-[var(--text-muted)]">सूर्योदय (Sunrise)</div>
              <div className="text-base font-bold text-amber-600">{record.sunrise}</div>
            </div>

            <div className="p-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
              <div className="text-xs text-[var(--text-muted)]">सूर्यास्त (Sunset)</div>
              <div className="text-base font-bold text-orange-600">{record.sunset}</div>
            </div>

            <div className="p-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
              <div className="text-xs text-[var(--text-muted)]">चंद्रोदय (Moonrise)</div>
              <div className="text-base font-bold text-blue-600">{record.moonrise || 'N/A'}</div>
            </div>

            <div className="p-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
              <div className="text-xs text-[var(--text-muted)]">चंद्रास्त (Moonset)</div>
              <div className="text-base font-bold text-indigo-600">{record.moonset || 'N/A'}</div>
            </div>
          </div>
        </div>

        {/* 3. Auspicious Muhurats vs Inauspicious Times */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Auspicious Muhurats */}
          <div className="p-4 rounded-2xl border border-emerald-300 dark:border-emerald-900 bg-emerald-50/20 dark:bg-emerald-950/20 space-y-2">
            <div className="flex items-center space-x-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
              <Award className="w-4 h-4" />
              <span>{language === 'mr' ? 'शुभ मुहूर्त (Auspicious Times)' : 'Auspicious Muhurats'}</span>
            </div>

            <div className="space-y-1 text-xs md:text-sm">
              <div className="flex justify-between py-1 border-b border-emerald-200/50">
                <span className="text-[var(--text-muted)]">अभिजित मुहूर्त:</span>
                <span className="font-bold text-emerald-800 dark:text-emerald-300">{record.abhijit_muhurat}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-emerald-200/50">
                <span className="text-[var(--text-muted)]">ब्रह्म मुहूर्त:</span>
                <span className="font-bold text-emerald-800 dark:text-emerald-300">{record.brahma_muhurat}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[var(--text-muted)]">अमृत काल:</span>
                <span className="font-bold text-emerald-800 dark:text-emerald-300">{record.amrit_kalam}</span>
              </div>
            </div>
          </div>

          {/* Inauspicious Rahukaal Times */}
          <div className="p-4 rounded-2xl border border-rose-300 dark:border-rose-900 bg-rose-50/20 dark:bg-rose-950/20 space-y-2">
            <div className="flex items-center space-x-2 text-rose-700 dark:text-rose-400 font-bold text-sm">
              <ShieldAlert className="w-4 h-4" />
              <span>{language === 'mr' ? 'अशुभ वेळ (Inauspicious Times)' : 'Inauspicious Windows'}</span>
            </div>

            <div className="space-y-1 text-xs md:text-sm">
              <div className="flex justify-between py-1 border-b border-rose-200/50">
                <span className="text-[var(--text-muted)]">राहुकाळ (Rahukaal):</span>
                <span className="font-bold text-rose-800 dark:text-rose-300">{record.rahukaal}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-rose-200/50">
                <span className="text-[var(--text-muted)]">यमगंड (Yamaganda):</span>
                <span className="font-bold text-rose-800 dark:text-rose-300">{record.yamaganda}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[var(--text-muted)]">गुलिक (Gulika):</span>
                <span className="font-bold text-rose-800 dark:text-rose-300">{record.gulika}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Notes & Commentary */}
        {record.notes && (
          <div className="p-3.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-start space-x-3 text-xs md:text-sm text-[var(--text-primary)] font-medium">
            <BookOpen className="w-5 h-5 text-[var(--primary-color)] flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[var(--primary-color)]">टीप / Notes: </span>
              {record.notes}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
