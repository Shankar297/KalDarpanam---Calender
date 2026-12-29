import React, { useEffect } from 'react';
import { Header } from './components/Header';
import { NavigationTabs } from './components/NavigationTabs';
import { MonthlyGrid } from './components/MonthlyGrid';
import { DayDetailModal } from './components/DayDetailModal';
import { MuhuratDirectory } from './components/MuhuratDirectory';
import { FestivalDirectory } from './components/FestivalDirectory';
import { HoroscopeView } from './components/HoroscopeView';
import { WidgetGenerator } from './components/WidgetGenerator';
import { useCalendarStore } from './store/useCalendarStore';

export function App() {
  const {
    theme,
    activeTab,
    selectedModalRecord,
    setSelectedModalRecord,
    fetchCurrentDataset
  } = useCalendarStore();

  useEffect(() => {
    fetchCurrentDataset();
  }, []);

  // Synchronize active theme with document element & body
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-saffron', 'theme-cosmic', 'theme-maroon', 'theme-parchment', 'dark');
    root.classList.add(`theme-${theme}`);
    
    if (theme === 'cosmic') {
      root.classList.add('dark');
    }
  }, [theme]);

  const handleCellClick = (record, dateStr) => {
    if (record) {
      setSelectedModalRecord(record);
    }
  };

  return (
    <div className={`min-h-screen theme-${theme} bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300`}>
      <Header />
      <NavigationTabs />

      <main className="pb-16">
        {activeTab === 'grid' && <MonthlyGrid onCellClick={handleCellClick} />}
        {activeTab === 'day' && selectedModalRecord && (
          <div className="max-w-4xl mx-auto p-4">
            <DayDetailModal record={selectedModalRecord} onClose={() => {}} />
          </div>
        )}
        {activeTab === 'widget' && <WidgetGenerator />}
        {activeTab === 'muhurats' && <MuhuratDirectory />}
        {activeTab === 'festivals' && <FestivalDirectory />}
        {activeTab === 'horoscope' && <HoroscopeView />}
      </main>

      {/* Daily Panchang Sheet / Modal */}
      {selectedModalRecord && (
        <DayDetailModal
          record={selectedModalRecord}
          onClose={() => setSelectedModalRecord(null)}
        />
      )}
    </div>
  );
}

export default App;
