import React from 'react';
import { useCalendarStore } from '../store/useCalendarStore';
import { getWeekdayHeaders, getMonthGridDays, getMonthName } from '../utils/dateUtils';
import { CalendarCell } from './CalendarCell';
import { formatNum } from '../utils/numberUtils';

export const MonthlyGrid = ({ onCellClick }) => {
  const {
    selectedYear,
    selectedMonth,
    language,
    useDevanagariDigits,
    datasetMap,
    isLoading
  } = useCalendarStore();

  const weekdayHeaders = getWeekdayHeaders(language);
  const gridCells = getMonthGridDays(selectedYear, selectedMonth);

  // Extract Shaka Samvat and Masa header info from 1st day of month if available
  const firstDayKey = `${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}-01`;
  const firstDayRecord = datasetMap[firstDayKey];

  return (
    <div className="max-w-7xl mx-auto px-2 md:px-4 py-4">
      {/* Month Banner Header (Inspired by Kalnirnay Banner) */}
      <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-white rounded-2xl p-4 mb-4 shadow-lg flex flex-wrap items-center justify-between gap-2 border border-amber-400">
        <div>
          <h2 className="text-2xl md:text-3xl font-black font-devanagari tracking-wide">
            {getMonthName(selectedMonth, language)} {formatNum(selectedYear, useDevanagariDigits)}
          </h2>
          <p className="text-xs md:text-sm font-semibold opacity-90">
            {firstDayRecord?.masa || ''} {firstDayRecord?.samvatsara ? `• ${firstDayRecord.samvatsara}` : ''}
          </p>
        </div>

        {/* Shaka Samvat Header Tag */}
        {firstDayRecord?.shaka_samvat && (
          <div className="bg-amber-950/40 px-3 py-1.5 rounded-xl border border-amber-300/40 text-xs md:text-sm font-bold text-amber-100">
            {firstDayRecord.shaka_samvat}
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-3" />
          <p className="text-sm font-bold text-[var(--text-muted)]">
            {language === 'mr' ? 'पंचांग लोड होत आहे...' : 'Loading Panchang Data...'}
          </p>
        </div>
      ) : (
        <div className="bg-[var(--bg-card)] rounded-2xl p-2 md:p-4 border border-[var(--border-color)] shadow-xl">
          {/* Weekday Column Headers (Sun to Sat) */}
          <div className="grid grid-cols-7 gap-1 md:gap-2 mb-2 text-center">
            {weekdayHeaders.map((header, idx) => {
              const isSunday = idx === 0;
              return (
                <div
                  key={idx}
                  className={`py-2 text-xs md:text-sm font-extrabold rounded-lg ${
                    isSunday
                      ? 'bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-300'
                      : 'bg-[var(--bg-secondary)] text-[var(--text-primary)]'
                  }`}
                >
                  {header}
                </div>
              );
            })}
          </div>

          {/* 7-Column Grid Matrix */}
          <div className="grid grid-cols-7 gap-1 md:gap-2">
            {gridCells.map((cell) => {
              const record = datasetMap[cell.dateStr] || null;
              return (
                <CalendarCell
                  key={cell.key}
                  cellData={cell}
                  dayRecord={record}
                  onCellClick={onCellClick}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
