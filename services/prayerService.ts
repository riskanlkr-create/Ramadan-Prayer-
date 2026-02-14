
import { PrayerName, District, PrayerTime, IslamicDate } from '../types';
import { BASE_PRAYER_TIMES, DISTRICTS } from '../constants';

export const getPrayerTimesForDate = (date: Date, districtId: string): PrayerTime[] => {
  const district = DISTRICTS.find(d => d.id === districtId) || DISTRICTS[0];
  const offset = district.offsetMinutes;

  return Object.entries(BASE_PRAYER_TIMES).map(([name, baseTime]) => {
    const [hours, minutes] = baseTime.split(':').map(Number);
    const timeDate = new Date(date);
    timeDate.setHours(hours, minutes + offset, 0, 0);

    return {
      name: name as PrayerName,
      time: timeDate.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false }),
      isActive: false
    };
  });
};

export const getIslamicDate = (date: Date): IslamicDate => {
  // Simplified calculation for demonstration (usually would use a library)
  // Ramadan 1447 starts approx Feb 18, 2026
  const ramadanStart = new Date('2026-02-18').getTime();
  const diffDays = Math.floor((date.getTime() - ramadanStart) / (1000 * 60 * 60 * 24));
  
  if (diffDays >= 0 && diffDays < 30) {
    return { day: diffDays + 1, month: 'Ramadan', year: 1447 };
  } else if (diffDays < 0 && diffDays > -30) {
    return { day: 30 + diffDays, month: 'Sha\'ban', year: 1447 };
  }
  
  return { day: 15, month: 'Sha\'ban', year: 1447 }; // Default fallback
};

export const formatTime = (date: Date): string => {
  return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
};
