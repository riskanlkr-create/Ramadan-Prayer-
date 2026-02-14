
export enum PrayerName {
  FAJR = 'Fajr',
  DHUHR = 'Dhuhr',
  ASR = 'Asr',
  MAGHRIB = 'Maghrib',
  ISHA = 'Isha',
  SUNRISE = 'Sunrise',
  SEHRI = 'Sehri End',
  IFTAR = 'Iftar'
}

export enum AzhanStyle {
  MAKKA = 'Makka',
  MADINA = 'Madina',
  TONE = 'Notification Tone'
}

export enum AppTheme {
  LIGHT = 'Light',
  DARK = 'Dark',
  RAMADAN_ANIMATED = 'Ramadan Animated'
}

export interface District {
  id: string;
  name: string;
  province: string;
  offsetMinutes: number;
}

export interface PrayerTime {
  name: PrayerName;
  time: string;
  isActive: boolean;
}

export interface AppSettings {
  districtId: string;
  azhanStyle: AzhanStyle;
  notificationsEnabled: Record<PrayerName, boolean>;
  volume: number;
  is24Hour: boolean;
  theme: AppTheme;
}

export interface Dua {
  id: string;
  title: string;
  arabic: string;
  english: string;
  tamil: string;
  category: 'sehri' | 'iftar' | 'azhan';
}

export interface IslamicDate {
  day: number;
  month: string;
  year: number;
}
