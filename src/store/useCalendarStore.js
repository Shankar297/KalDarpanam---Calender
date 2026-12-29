import { create } from 'zustand';
import { loadCalendarDataset } from '../services/storageService';

const now = new Date();
const initialYear = now.getFullYear(); // 2026
const initialMonth = now.getMonth();   // 6 (July)
const initialDayStr = String(now.getDate()).padStart(2, '0');
const initialMonthStr = String(initialMonth + 1).padStart(2, '0');
const initialDateStr = `${initialYear}-${initialMonthStr}-${initialDayStr}`;

export const useCalendarStore = create((set, get) => ({
  selectedYear: initialYear,
  selectedMonth: initialMonth,
  selectedDateStr: initialDateStr,
  language: 'mr', // Default Marathi
  theme: 'saffron', // Default Saffron Gold theme
  useDevanagariDigits: true,
  activeTab: 'grid',
  selectedModalRecord: null,
  dataset: [],
  datasetMap: {},
  isLoading: false,

  setYear: (year) => {
    set({ selectedYear: year });
    get().fetchCurrentDataset();
  },

  setMonth: (monthIndex) => {
    set({ selectedMonth: monthIndex });
  },

  setLanguage: (lang) => {
    const isDevanagari = lang === 'mr' || lang === 'hi';
    set({ language: lang, useDevanagariDigits: isDevanagari });
    get().fetchCurrentDataset();
  },

  setTheme: (themeName) => {
    set({ theme: themeName });
  },

  setDevanagariDigits: (val) => {
    set({ useDevanagariDigits: val });
  },

  setActiveTab: (tab) => {
    set({ activeTab: tab });
  },

  setSelectedDateStr: (dateStr) => {
    set({ selectedDateStr: dateStr });
  },

  setSelectedModalRecord: (record) => {
    set({ selectedModalRecord: record });
  },

  goToToday: async () => {
    const currentDate = new Date();
    const yr = currentDate.getFullYear();
    const mo = currentDate.getMonth();
    const dayStr = String(currentDate.getDate()).padStart(2, '0');
    const moStr = String(mo + 1).padStart(2, '0');
    const dtStr = `${yr}-${moStr}-${dayStr}`;

    const currentSelectedYear = get().selectedYear;
    const currentLanguage = get().language;

    if (currentSelectedYear !== yr) {
      set({ selectedYear: yr, selectedMonth: mo, selectedDateStr: dtStr, isLoading: true });
      const records = await loadCalendarDataset(yr, currentLanguage);
      const map = {};
      records.forEach(r => {
        if (r.date) map[r.date] = r;
      });
      set({
        dataset: records,
        datasetMap: map,
        isLoading: false,
        selectedModalRecord: map[dtStr] || null
      });
    } else {
      set({
        selectedMonth: mo,
        selectedDateStr: dtStr,
        selectedModalRecord: get().datasetMap[dtStr] || null
      });
    }
  },

  fetchCurrentDataset: async () => {
    const { selectedYear, language } = get();
    set({ isLoading: true });

    const records = await loadCalendarDataset(selectedYear, language);
    const map = {};
    records.forEach(r => {
      if (r.date) map[r.date] = r;
    });

    set({
      dataset: records,
      datasetMap: map,
      isLoading: false
    });
  }
}));
