
import { District, PrayerName, Dua } from './types';

export const DISTRICTS: District[] = [
  { id: 'colombo', name: 'Colombo', province: 'Western', offsetMinutes: 0 },
  { id: 'gampaha', name: 'Gampaha', province: 'Western', offsetMinutes: 0 },
  { id: 'kalutara', name: 'Kalutara', province: 'Western', offsetMinutes: 0 },
  { id: 'kandy', name: 'Kandy', province: 'Central', offsetMinutes: -2 },
  { id: 'matale', name: 'Matale', province: 'Central', offsetMinutes: -3 },
  { id: 'nuwaraeliya', name: 'Nuwara Eliya', province: 'Central', offsetMinutes: -2 },
  { id: 'galle', name: 'Galle', province: 'Southern', offsetMinutes: 1 },
  { id: 'matara', name: 'Matara', province: 'Southern', offsetMinutes: 0 },
  { id: 'hambantota', name: 'Hambantota', province: 'Southern', offsetMinutes: -3 },
  { id: 'jaffna', name: 'Jaffna', province: 'Northern', offsetMinutes: -2 },
  { id: 'mannar', name: 'Mannar', province: 'Northern', offsetMinutes: 1 },
  { id: 'vavuniya', name: 'Vavuniya', province: 'Northern', offsetMinutes: -1 },
  { id: 'batticaloa', name: 'Batticaloa', province: 'Eastern', offsetMinutes: -7 },
  { id: 'ampara', name: 'Ampara', province: 'Eastern', offsetMinutes: -6 },
  { id: 'trincomalee', name: 'Trincomalee', province: 'Eastern', offsetMinutes: -6 },
  { id: 'kurunegala', name: 'Kurunegala', province: 'North Western', offsetMinutes: -1 },
  { id: 'puttalam', name: 'Puttalam', province: 'North Western', offsetMinutes: 1 },
  { id: 'anuradhapura', name: 'Anuradhapura', province: 'North Central', offsetMinutes: -3 },
  { id: 'polonnaruwa', name: 'Polonnaruwa', province: 'North Central', offsetMinutes: -5 },
  { id: 'badulla', name: 'Badulla', province: 'Uva', offsetMinutes: -4 },
  { id: 'monaragala', name: 'Monaragala', province: 'Uva', offsetMinutes: -5 },
  { id: 'ratnapura', name: 'Ratnapura', province: 'Sabaragamuwa', offsetMinutes: -1 },
  { id: 'kegalle', name: 'Kegalle', province: 'Sabaragamuwa', offsetMinutes: -1 },
];

export const BASE_PRAYER_TIMES: Record<PrayerName, string> = {
  [PrayerName.FAJR]: '05:08',
  [PrayerName.SUNRISE]: '06:22',
  [PrayerName.DHUHR]: '12:24',
  [PrayerName.ASR]: '15:45',
  [PrayerName.MAGHRIB]: '18:24',
  [PrayerName.ISHA]: '19:34',
  [PrayerName.SEHRI]: '05:03',
  [PrayerName.IFTAR]: '18:24',
};

export const DUAS: Dua[] = [
  {
    id: 'sehri',
    title: 'Dua for Sehri (Intention)',
    category: 'sehri',
    arabic: 'وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ رَمَضَانَ',
    english: 'I intend to keep the fast for tomorrow in the month of Ramadan.',
    tamil: 'இந்த ரமலான் மாதத்தின் நாளைய நோன்பை நோற்க நிய்யத் செய்கிறேன்.'
  },
  {
    id: 'iftar',
    title: 'Dua for Iftar',
    category: 'iftar',
    arabic: 'اللَّهُمَّ إِنِّي لَكَ صُمْتُ وَبِكَ آمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ',
    english: 'O Allah, I fasted for You and I believe in You and I put my trust in You and I break my fast with Your sustenance.',
    tamil: 'யா அல்லாஹ்! உனக்காகவே நான் நோன்பு நோற்றேன். உன்னையே நான் ஈமான் கொண்டேன். உன் மீதே நான் முழு நம்பிக்கை வைத்தேன். நீ வழங்கிய உணவைக் கொண்டே நான் நோன்பு துறக்கிறேன்.'
  },
  {
    id: 'azhan',
    title: 'Dua After Azhan',
    category: 'azhan',
    arabic: 'اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ',
    english: 'O Allah, Lord of this perfect call and established prayer, grant Muhammad the intercession and favor, and raise him to the honored station You have promised him.',
    tamil: 'யா அல்லாஹ்! பூரணமான இந்த அழைப்பிற்கும், நிலைபெற்றுள்ள இந்த தொழுகைக்கும் அதிபதியே! முஹம்மது (ஸல்) அவர்களுக்கு வஸீலா எனும் அந்தஸ்தையும் சிறப்பையும் வழங்கிடுவாயாக! நீ அவர்களுக்கு வாக்களித்த புகழத்தக்க இடத்தில் அவர்களை எழுப்புவாயாக!'
  }
];

export const RAMADAN_2026_START = new Date('2026-02-18');
export const RAMADAN_2026_END = new Date('2026-03-19');
