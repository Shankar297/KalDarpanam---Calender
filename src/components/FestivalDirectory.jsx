import React, { useState } from 'react';
import { Search, Star, Flag, Calendar } from 'lucide-react';
import { useCalendarStore } from '../store/useCalendarStore';

export const FestivalDirectory = () => {
  const { dataset, language } = useCalendarStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  // Filter festivals and holidays
  const events = dataset.filter((d) => {
    const hasFest = d.festival && d.festival.length > 0;
    const isHol = d.holiday && d.holiday_name;

    if (filterType === 'festivals' && !hasFest) return false;
    if (filterType === 'holidays' && !isHol) return false;
    if (!hasFest && !isHol) return false;

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const festMatch = d.festival?.some(f => f.toLowerCase().includes(q));
      const holMatch = d.holiday_name?.toLowerCase().includes(q);
      const dateMatch = d.date.includes(q);
      return festMatch || holMatch || dateMatch;
    }

    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Search & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[260px]">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-[var(--text-muted)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'mr' ? 'सण किंवा सुट्टी शोधा...' : language === 'hi' ? 'त्योहार या छुट्टी खोजें...' : 'Search festival or holiday...'}
            className="w-full pl-10 pr-4 py-2.5 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl text-xs md:text-sm text-[var(--text-primary)] outline-none focus:border-[var(--primary-color)] transition shadow-sm"
          />
        </div>

        <div className="flex items-center space-x-1.5 bg-[var(--bg-card)] p-1 rounded-2xl border border-[var(--border-color)] shadow-sm">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              filterType === 'all' ? 'bg-[var(--primary-color)] text-white' : 'text-[var(--text-muted)]'
            }`}
          >
            {language === 'mr' ? 'सर्व' : 'All'}
          </button>
          <button
            onClick={() => setFilterType('festivals')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              filterType === 'festivals' ? 'bg-[var(--primary-color)] text-white' : 'text-[var(--text-muted)]'
            }`}
          >
            {language === 'mr' ? 'सण / उत्सव' : 'Festivals'}
          </button>
          <button
            onClick={() => setFilterType('holidays')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              filterType === 'holidays' ? 'bg-[var(--primary-color)] text-white' : 'text-[var(--text-muted)]'
            }`}
          >
            {language === 'mr' ? 'सरकारी सुट्ट्या' : 'Holidays'}
          </button>
        </div>
      </div>

      {/* Events Directory List */}
      <div className="space-y-3">
        {events.map((evt, idx) => (
          <div
            key={idx}
            className="bg-[var(--bg-card)] border border-[var(--border-color)] p-4 rounded-2xl shadow-sm flex flex-wrap items-center justify-between gap-3 hover:border-[var(--primary-color)] transition"
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                evt.festival?.length > 0
                  ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                  : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
              }`}>
                {evt.festival?.length > 0 ? <Star className="w-5 h-5" /> : <Flag className="w-5 h-5" />}
              </div>

              <div>
                <h4 className="text-base font-extrabold text-[var(--text-primary)]">
                  {evt.festival?.join(', ') || evt.holiday_name}
                </h4>
                <p className="text-xs text-[var(--text-muted)] font-medium">
                  {evt.tithi} • {evt.masa} {evt.paksha}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-xs font-black text-[var(--primary-color)] bg-[var(--bg-secondary)] px-3 py-1.5 rounded-xl border border-[var(--border-color)]">
              <Calendar className="w-3.5 h-3.5" />
              <span>{evt.date} ({evt.weekday})</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
