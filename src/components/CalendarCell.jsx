import React from 'react';
import { useCalendarStore } from '../store/useCalendarStore';
import { formatNum } from '../utils/numberUtils';

const now = new Date();
const todayYr = now.getFullYear();
const todayMo = String(now.getMonth() + 1).padStart(2, '0');
const todayDa = String(now.getDate()).padStart(2, '0');
const todayDateStr = `${todayYr}-${todayMo}-${todayDa}`;

export const CalendarCell = ({ cellData, dayRecord, onCellClick }) => {
  const { useDevanagariDigits, language } = useCalendarStore();

  if (cellData.isPadding) {
    return (
      <div className="min-h-[90px] md:min-h-[120px] bg-[var(--bg-secondary)] opacity-30 border border-[var(--border-color)] rounded-xl" />
    );
  }

  const { dayNumber, dayOfWeek, dateStr } = cellData;
  const isToday = dateStr === todayDateStr;
  const isSunday = dayOfWeek === 0;
  const isHoliday = dayRecord?.holiday || isSunday;
  const hasFestival = dayRecord?.festival && dayRecord.festival.length > 0;

  // Number color styling (Red for Sunday/Holidays)
  const numberColorClass = isHoliday ? 'text-[var(--sunday-red)]' : 'text-[var(--text-primary)]';

  const todayLabel = language === 'mr' ? 'आज' : language === 'hi' ? 'आज' : 'Today';

  return (
    <div
      onClick={() => onCellClick(dayRecord, dateStr)}
      className={`group relative min-h-[95px] md:min-h-[125px] p-2 rounded-xl border calendar-cell flex flex-col justify-between cursor-pointer transition-all duration-200 shadow-sm ${
        isToday
          ? 'border-amber-500 ring-2 ring-amber-500 shadow-lg scale-[1.02] z-10'
          : 'border-[var(--border-color)]'
      } ${isHoliday && !isToday ? 'bg-red-50/20' : ''}`}
    >
      {/* Top Bar: Short Tithi / Paksha Code & Large Date Number */}
      <div className="flex items-start justify-between">
        {/* Short Paksha & Tithi Code */}
        <div className="text-[10px] md:text-xs font-bold text-[var(--primary-color)] line-clamp-1">
          {dayRecord?.short_tithi_paksha || dayRecord?.tithi?.split(' ')[0] || ''}
        </div>

        {/* Date Number & Optional Today Badge */}
        <div className="flex items-center space-x-1">
          {isToday && (
            <span className="px-1.5 py-0.5 text-[9px] font-black rounded-md bg-amber-500 text-white animate-pulse">
              {todayLabel}
            </span>
          )}
          <div className={`text-xl md:text-2xl font-black font-devanagari tracking-tight ${numberColorClass}`}>
            {formatNum(dayNumber, useDevanagariDigits)}
          </div>
        </div>
      </div>

      {/* Middle Content: Festival & Special Observances */}
      <div className="my-1 space-y-1">
        {hasFestival && (
          <div className="inline-block w-full px-1.5 py-0.5 rounded-md text-[10px] md:text-xs font-extrabold bg-amber-500 text-white truncate shadow-sm">
            {dayRecord.festival[0]}
          </div>
        )}

        {dayRecord?.special_day && !hasFestival && (
          <div className="inline-block px-1.5 py-0.5 rounded-md text-[9px] md:text-[10px] font-bold bg-amber-100 text-amber-900 truncate">
            {dayRecord.special_day}
          </div>
        )}
      </div>

      {/* Footer Bar: Sunrise, Sunset, & Moon Rashi */}
      <div className="pt-1 border-t border-[var(--border-color)]/40 flex items-center justify-between text-[9px] md:text-[10px] text-[var(--text-muted)] font-medium">
        <span>{dayRecord?.sunrise ? dayRecord.sunrise.slice(0, 5) : ''}</span>
        
        {/* Moon Rashi Badge */}
        {dayRecord?.moon_rashi && (
          <span className="px-1 bg-[var(--badge-bg)] text-[var(--badge-text)] rounded text-[9px] font-bold">
            {dayRecord.moon_rashi.split(' ')[0]}
          </span>
        )}

        <span>{dayRecord?.sunset ? dayRecord.sunset.slice(0, 5) : ''}</span>
      </div>
    </div>
  );
};
