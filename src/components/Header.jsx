import React from 'react';
import {
  Calendar,
  Globe,
  Palette,
  Sun,
  Moon,
  Sparkles,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useCalendarStore } from '../store/useCalendarStore';
import { getMonthName } from '../utils/dateUtils';
import { formatNum } from '../utils/numberUtils';

export const Header = () => {
  const {
    selectedYear,
    selectedMonth,
    language,
    theme,
    useDevanagariDigits,
    setYear,
    setMonth,
    setLanguage,
    setTheme,
    setDevanagariDigits,
    goToToday
  } = useCalendarStore();

  const handlePrevMonth = () => {
    if (selectedMonth === 0) {
      setYear(selectedYear - 1);
      setMonth(11);
    } else {
      setMonth(selectedMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (selectedMonth === 11) {
      setYear(selectedYear + 1);
      setMonth(0);
    } else {
      setMonth(selectedMonth + 1);
    }
  };

  const titleText = language === 'mr' ? 'कालदर्पणम्' : language === 'hi' ? 'कालदर्पणम' : 'KalDarpanam';
  const subtitleText = language === 'mr' ? 'अचूक पंचांग व कॅलेंडर' : language === 'hi' ? 'सटीक पंचांग एवं कैलेंडर' : 'Precision Offline Panchang';

  return (
    <header className="sticky top-0 z-30 shadow-md transition-colors bg-[var(--bg-card)] border-b border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand Logo & Name */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-400 text-white flex items-center justify-center shadow-lg font-bold text-xl">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold font-devanagari tracking-wide text-[var(--primary-color)]">
              {titleText}
            </h1>
            <p className="text-xs text-[var(--text-muted)] font-medium">
              {subtitleText}
            </p>
          </div>
        </div>

        {/* Month & Year Navigation Controls */}
        <div className="flex items-center space-x-2 bg-[var(--bg-secondary)] px-3 py-1.5 rounded-xl border border-[var(--border-color)]">
          <button
            onClick={handlePrevMonth}
            className="p-1 rounded-lg hover:bg-[var(--bg-card)] text-[var(--text-primary)] transition"
            title="Previous Month"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Month Selector Dropdown */}
          <select
            value={selectedMonth}
            onChange={(e) => setMonth(Number(e.target.value))}
            className="bg-transparent font-bold text-base md:text-lg text-[var(--text-primary)] outline-none cursor-pointer"
          >
            {Array.from({ length: 12 }).map((_, idx) => (
              <option key={idx} value={idx} className="bg-[var(--bg-card)] text-[var(--text-primary)]">
                {getMonthName(idx, language)}
              </option>
            ))}
          </select>

          {/* Year Selector Dropdown */}
          <select
            value={selectedYear}
            onChange={(e) => setYear(Number(e.target.value))}
            className="bg-transparent font-bold text-base md:text-lg text-[var(--primary-color)] outline-none cursor-pointer"
          >
            {[2025, 2026, 2027, 2028, 2029, 2030].map((yr) => (
              <option key={yr} value={yr} className="bg-[var(--bg-card)] text-[var(--text-primary)]">
                {formatNum(yr, useDevanagariDigits)}
              </option>
            ))}
          </select>

          <button
            onClick={handleNextMonth}
            className="p-1 rounded-lg hover:bg-[var(--bg-card)] text-[var(--text-primary)] transition"
            title="Next Month"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Today Button */}
          <button
            onClick={goToToday}
            className="ml-2 px-2.5 py-1 text-xs md:text-sm font-semibold rounded-lg bg-[var(--primary-color)] text-white hover:opacity-90 transition shadow-sm"
          >
            {language === 'mr' ? 'आज' : language === 'hi' ? 'आज' : 'Today'}
          </button>
        </div>

        {/* Global Settings (Language, Theme, Numeral Digits) */}
        <div className="flex items-center space-x-2 text-sm">
          {/* Digits Toggle */}
          <button
            onClick={() => setDevanagariDigits(!useDevanagariDigits)}
            className="px-2.5 py-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] font-bold text-xs hover:opacity-80 transition"
            title="Toggle Numeral Script"
          >
            {useDevanagariDigits ? '१२३ (मराठी)' : '123 (Eng)'}
          </button>

          {/* Language Switcher */}
          <div className="flex items-center bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)] p-0.5">
            <button
              onClick={() => setLanguage('mr')}
              className={`px-2.5 py-1 text-xs rounded-lg font-bold transition ${
                language === 'mr' ? 'bg-[var(--primary-color)] text-white' : 'text-[var(--text-muted)]'
              }`}
            >
              मराठी
            </button>
            <button
              onClick={() => setLanguage('hi')}
              className={`px-2.5 py-1 text-xs rounded-lg font-bold transition ${
                language === 'hi' ? 'bg-[var(--primary-color)] text-white' : 'text-[var(--text-muted)]'
              }`}
            >
              हिंदी
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 text-xs rounded-lg font-bold transition ${
                language === 'en' ? 'bg-[var(--primary-color)] text-white' : 'text-[var(--text-muted)]'
              }`}
            >
              ENG
            </button>
          </div>

          {/* Theme Dropdown */}
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="bg-[var(--bg-secondary)] text-[var(--text-primary)] text-xs font-semibold px-2 py-1.5 rounded-xl border border-[var(--border-color)] outline-none cursor-pointer"
          >
            <option value="saffron">🟠 Saffron Gold</option>
            <option value="cosmic">🌙 Dark Cosmic</option>
            <option value="maroon">🔴 Royal Maroon</option>
            <option value="parchment">📜 Copper Parchment</option>
          </select>
        </div>
      </div>
    </header>
  );
};
