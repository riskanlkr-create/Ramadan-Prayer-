
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Layout } from './components/Layout';
import { Clock } from './components/Clock';
import { Countdown } from './components/Countdown';
import { PrayerList } from './components/PrayerList';
import { RamadanDashboard } from './components/RamadanDashboard';
import { SettingsModal } from './components/SettingsModal';
import { DuaSection } from './components/DuaSection';
import { AppSettings, AzhanStyle, AppTheme, PrayerName, PrayerTime } from './types';
import { getPrayerTimesForDate } from './services/prayerService';
import { RAMADAN_2026_START, RAMADAN_2026_END } from './constants';
import { playAzhan } from './services/audioService';

const App: React.FC = () => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [activeTab, setActiveTab] = useState<'home' | 'duas'>('home');
  const lastPlayedRef = useRef<string | null>(null);
  
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('ramadan_app_settings');
    if (saved) return JSON.parse(saved);
    return {
      districtId: 'colombo',
      azhanStyle: AzhanStyle.MAKKA,
      notificationsEnabled: {
        [PrayerName.FAJR]: true,
        [PrayerName.DHUHR]: true,
        [PrayerName.ASR]: true,
        [PrayerName.MAGHRIB]: true,
        [PrayerName.ISHA]: true,
        [PrayerName.SUNRISE]: false,
        [PrayerName.SEHRI]: false,
        [PrayerName.IFTAR]: true,
      } as Record<PrayerName, boolean>,
      volume: 80,
      is24Hour: false,
      theme: AppTheme.RAMADAN_ANIMATED
    };
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Request Notifications for Background Alerts
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  // Update clock
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Automatic Azhan Logic with Notification
  useEffect(() => {
    const checkPrayers = () => {
      const nowStr = currentTime.toLocaleTimeString('en-GB', { 
        hour: '2-digit', 
        minute: '2-digit', 
        hour12: false, 
        timeZone: 'Asia/Colombo' 
      });
      const currentDay = currentTime.toDateString();
      const identifier = `${currentDay}-${nowStr}`;

      if (lastPlayedRef.current === identifier) return;

      const currentPrayers = getPrayerTimesForDate(currentTime, settings.districtId);
      const prayerToPlay = currentPrayers.find(p => p.time === nowStr && settings.notificationsEnabled[p.name]);

      if (prayerToPlay) {
        lastPlayedRef.current = identifier;
        playAzhan(settings.azhanStyle, settings.volume);
        
        // Show notification even if backgrounded
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification(`Time for ${prayerToPlay.name}`, {
            body: `Azhan is playing. Current time in ${settings.districtId.toUpperCase()}: ${nowStr}`,
            icon: '/favicon.ico',
            silent: false
          });
        }
      }
    };

    checkPrayers();
  }, [currentTime, settings]);

  useEffect(() => {
    localStorage.setItem('ramadan_app_settings', JSON.stringify(settings));
  }, [settings]);

  const prayers = useMemo(() => {
    return getPrayerTimesForDate(currentTime, settings.districtId);
  }, [currentTime, settings.districtId]);

  const nextPrayer = useMemo(() => {
    const mainNames = [PrayerName.FAJR, PrayerName.DHUHR, PrayerName.ASR, PrayerName.MAGHRIB, PrayerName.ISHA];
    const sorted = [...prayers]
      .filter(p => mainNames.includes(p.name))
      .sort((a, b) => a.time.localeCompare(b.time));

    const upcoming = sorted.find(p => {
      const [h, m] = p.time.split(':').map(Number);
      const prayerDate = new Date(currentTime);
      prayerDate.setHours(h, m, 0, 0);
      return prayerDate.getTime() > currentTime.getTime();
    });

    return upcoming || sorted[0] || null;
  }, [prayers, currentTime]);

  const isRamadan = useMemo(() => {
    return currentTime >= RAMADAN_2026_START && currentTime <= RAMADAN_2026_END;
  }, [currentTime]);

  const updateSettings = useCallback((newSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  const toggleMute = useCallback((name: PrayerName) => {
    setSettings(prev => ({
      ...prev,
      notificationsEnabled: {
        ...prev.notificationsEnabled,
        [name]: !prev.notificationsEnabled[name]
      }
    }));
  }, []);

  return (
    <Layout theme={settings.theme}>
      <header className="flex justify-between items-center mb-8 relative z-20">
        <div className={`text-xl font-bold flex items-center gap-2 ${isRamadan ? 'text-amber-500' : 'text-emerald-700'}`}>
          <i className="fas fa-star-and-crescent animate-pulse"></i>
          <span>Ramadan Prayer</span>
        </div>
        <button 
          onClick={() => setIsSettingsOpen(true)}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
            isRamadan ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/10 text-emerald-600'
          }`}
        >
          <i className="fas fa-sliders"></i>
        </button>
      </header>

      {activeTab === 'home' ? (
        <div className="animate-in fade-in duration-500">
          <Clock currentTime={currentTime} isRamadan={isRamadan} is24Hour={settings.is24Hour} />
          
          <RamadanDashboard prayers={prayers} isRamadan={isRamadan} />
          
          <Countdown nextPrayer={nextPrayer} currentTime={currentTime} isRamadan={isRamadan} />

          <div className="flex justify-between items-center mb-4 relative z-20">
            <h3 className="font-bold text-lg">Daily Times</h3>
            <div className="text-[10px] font-bold opacity-60 bg-slate-500/10 px-2 py-1 rounded-md">{settings.districtId.toUpperCase()}</div>
          </div>

          <PrayerList 
            prayers={prayers} 
            nextPrayer={nextPrayer} 
            isRamadan={isRamadan}
            onToggleMute={toggleMute}
            mutedPrayers={Object.fromEntries(
              Object.entries(settings.notificationsEnabled).map(([k, v]) => [k, !v])
            )}
          />
        </div>
      ) : (
        <DuaSection theme={settings.theme} />
      )}

      {/* Navigation Bar */}
      <nav className={`fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 flex justify-around items-center backdrop-blur-xl border-t z-50 transition-colors duration-300 ${
        settings.theme === AppTheme.RAMADAN_ANIMATED ? 'bg-slate-900/60 border-amber-900/20' : 
        settings.theme === AppTheme.DARK ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-100'
      }`}>
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'home' ? (isRamadan ? 'text-amber-500 scale-110' : 'text-emerald-600 scale-110') : 'opacity-40 hover:opacity-100'}`}
        >
          <i className="fas fa-mosque text-lg"></i>
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button 
          onClick={() => setActiveTab('duas')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'duas' ? (isRamadan ? 'text-amber-500 scale-110' : 'text-emerald-600 scale-110') : 'opacity-40 hover:opacity-100'}`}
        >
          <i className="fas fa-hands-praying text-lg"></i>
          <span className="text-[10px] font-bold">Duas</span>
        </button>
        <button 
          onClick={() => setIsSettingsOpen(true)} 
          className="flex flex-col items-center gap-1 opacity-40 hover:opacity-100 transition-all"
        >
          <i className="fas fa-cog text-lg"></i>
          <span className="text-[10px] font-bold">Options</span>
        </button>
      </nav>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        updateSettings={updateSettings}
        isRamadan={isRamadan}
      />
    </Layout>
  );
};

export default App;
