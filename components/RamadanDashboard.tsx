
import React from 'react';
import { PrayerTime, PrayerName } from '../types';

interface RamadanDashboardProps {
  prayers: PrayerTime[];
  isRamadan: boolean;
}

export const RamadanDashboard: React.FC<RamadanDashboardProps> = ({ prayers, isRamadan }) => {
  if (!isRamadan) return null;

  const sehri = prayers.find(p => p.name === PrayerName.SEHRI);
  const iftar = prayers.find(p => p.name === PrayerName.IFTAR);

  return (
    <div className="grid grid-cols-2 gap-4 mb-8">
      <div className="bg-gradient-to-br from-amber-600/20 to-amber-900/20 p-5 rounded-3xl border border-amber-500/30 text-center">
        <div className="text-amber-500 text-xs font-bold uppercase tracking-wider mb-1">Sehri End</div>
        <div className="text-2xl font-mono font-bold">{sehri?.time}</div>
        <div className="text-[10px] opacity-60 mt-1">Today's Fast Begins</div>
      </div>
      <div className="bg-gradient-to-br from-emerald-600/20 to-emerald-900/20 p-5 rounded-3xl border border-emerald-500/30 text-center">
        <div className="text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">Iftar Time</div>
        <div className="text-2xl font-mono font-bold">{iftar?.time}</div>
        <div className="text-[10px] opacity-60 mt-1">Today's Fast Ends</div>
      </div>
    </div>
  );
};
