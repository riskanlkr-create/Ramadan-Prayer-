
import React from 'react';
import { PrayerTime, PrayerName } from '../types';

interface PrayerListProps {
  prayers: PrayerTime[];
  nextPrayer: PrayerTime | null;
  isRamadan: boolean;
  onToggleMute: (name: PrayerName) => void;
  mutedPrayers: Record<string, boolean>;
}

export const PrayerList: React.FC<PrayerListProps> = ({ prayers, nextPrayer, isRamadan, onToggleMute, mutedPrayers }) => {
  const mainPrayers = prayers.filter(p => 
    [PrayerName.FAJR, PrayerName.DHUHR, PrayerName.ASR, PrayerName.MAGHRIB, PrayerName.ISHA].includes(p.name)
  );

  return (
    <div className="space-y-3 relative z-20 pb-10">
      {mainPrayers.map((prayer) => {
        const isNext = nextPrayer?.name === prayer.name;
        const isMuted = mutedPrayers[prayer.name];

        return (
          <div 
            key={prayer.name}
            className={`flex items-center justify-between p-4 rounded-2xl transition-all ${
              isNext 
                ? (isRamadan ? 'bg-amber-500/20 border-2 border-amber-500/50' : 'bg-emerald-100 border-2 border-emerald-500') 
                : (isRamadan ? 'bg-slate-900/60 border border-amber-900/10' : 'bg-white border border-slate-100 shadow-sm')
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                isNext 
                  ? (isRamadan ? 'bg-amber-500 text-slate-900' : 'bg-emerald-500 text-white') 
                  : (isRamadan ? 'bg-slate-800 text-amber-500' : 'bg-slate-100 text-slate-500')
              }`}>
                <i className={`fas ${
                  prayer.name === PrayerName.FAJR ? 'fa-cloud-sun' :
                  prayer.name === PrayerName.DHUHR ? 'fa-sun' :
                  prayer.name === PrayerName.ASR ? 'fa-sun-plant-wilt' :
                  prayer.name === PrayerName.MAGHRIB ? 'fa-moon' : 'fa-star-and-crescent'
                }`}></i>
              </div>
              <div>
                <div className="font-bold">{prayer.name}</div>
                {isNext && <div className="text-[10px] font-bold uppercase tracking-wider opacity-60">Upcoming</div>}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className={`text-xl font-mono font-bold ${isNext ? (isRamadan ? 'text-amber-500' : 'text-emerald-600') : ''}`}>
                {prayer.time}
              </div>
              <button 
                onClick={() => onToggleMute(prayer.name)}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                  isMuted 
                    ? 'text-red-400 bg-red-400/10' 
                    : (isRamadan ? 'text-amber-500 bg-amber-500/10' : 'text-emerald-500 bg-emerald-500/10')
                }`}
              >
                <i className={`fas ${isMuted ? 'fa-bell-slash' : 'fa-bell'}`}></i>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
