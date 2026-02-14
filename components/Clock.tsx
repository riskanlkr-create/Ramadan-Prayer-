
import React from 'react';
import { formatDate, getIslamicDate } from '../services/prayerService';

interface ClockProps {
  currentTime: Date;
  isRamadan: boolean;
  is24Hour: boolean;
}

export const Clock: React.FC<ClockProps> = ({ currentTime, isRamadan, is24Hour }) => {
  const islamicDate = getIslamicDate(currentTime);

  const timeString = currentTime.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: !is24Hour,
    timeZone: 'Asia/Colombo'
  });

  return (
    <div className="text-center mb-8">
      <div className={`text-sm font-bold uppercase tracking-widest mb-1 ${isRamadan ? 'text-amber-400' : 'text-emerald-600'}`}>
        {islamicDate.day} {islamicDate.month} {islamicDate.year} AH
      </div>
      <div className={`text-6xl font-black tracking-tighter mb-1 font-mono tabular-nums drop-shadow-md`}>
        {timeString}
      </div>
      <div className="flex items-center justify-center gap-2 text-slate-500 text-xs font-semibold uppercase tracking-wide opacity-80">
        <span>{formatDate(currentTime)}</span>
        <span className="opacity-30">•</span>
        <span>SLT (UTC+5:30)</span>
      </div>
    </div>
  );
};
