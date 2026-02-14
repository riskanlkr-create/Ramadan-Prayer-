
import React, { useState, useEffect } from 'react';
import { PrayerTime } from '../types';

interface CountdownProps {
  nextPrayer: PrayerTime | null;
  currentTime: Date;
  isRamadan: boolean;
}

export const Countdown: React.FC<CountdownProps> = ({ nextPrayer, currentTime, isRamadan }) => {
  const [timeLeft, setTimeLeft] = useState<string>('--:--:--');

  useEffect(() => {
    if (!nextPrayer) return;

    const timer = setInterval(() => {
      const [hours, minutes] = nextPrayer.time.split(':').map(Number);
      const target = new Date(currentTime);
      target.setHours(hours, minutes, 0, 0);
      
      // If target is already passed today, set to tomorrow
      if (target.getTime() < currentTime.getTime()) {
        target.setDate(target.getDate() + 1);
      }

      const diff = target.getTime() - currentTime.getTime();
      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`);
    }, 1000);

    return () => clearInterval(timer);
  }, [nextPrayer, currentTime]);

  if (!nextPrayer) return null;

  return (
    <div className={`rounded-3xl p-6 mb-8 text-center transition-all shadow-lg ${
      isRamadan ? 'bg-amber-950/40 border border-amber-900/50' : 'bg-emerald-600 text-white'
    }`}>
      <div className="text-sm opacity-80 uppercase tracking-wider mb-2">Next Prayer</div>
      <div className="text-2xl font-bold mb-1">{nextPrayer.name} at {nextPrayer.time}</div>
      <div className={`text-4xl font-mono font-bold ${isRamadan ? 'text-amber-400' : 'text-white'}`}>
        -{timeLeft}
      </div>
    </div>
  );
};
