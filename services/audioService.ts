
import { AzhanStyle } from '../types';

const AZHAN_URLS: Record<AzhanStyle, string> = {
  [AzhanStyle.MAKKA]: 'https://www.islamcan.com/audio/adhan/azan1.mp3',
  [AzhanStyle.MADINA]: 'https://www.islamcan.com/audio/adhan/azan2.mp3',
  [AzhanStyle.TONE]: 'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'
};

// Use a public CORS proxy for caching to avoid "Failed to fetch" errors
const CORS_PROXY = 'https://api.allorigins.win/raw?url=';

let audioInstance: HTMLAudioElement | null = null;

/**
 * Simple IndexedDB wrapper for storing large audio blobs
 */
const dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
  const request = indexedDB.open('RamadanAppDB', 1);
  request.onupgradeneeded = () => {
    request.result.createObjectStore('audio_cache');
  };
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});

const getCachedAudio = async (key: string): Promise<string | null> => {
  try {
    const db = await dbPromise;
    return new Promise((resolve) => {
      const tx = db.transaction('audio_cache', 'readonly');
      const store = tx.objectStore('audio_cache');
      const request = store.get(key);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => resolve(null);
    });
  } catch (e) {
    return null;
  }
};

const setCachedAudio = async (key: string, data: string): Promise<void> => {
  try {
    const db = await dbPromise;
    const tx = db.transaction('audio_cache', 'readwrite');
    const store = tx.objectStore('audio_cache');
    store.put(data, key);
  } catch (e) {
    console.error("IndexedDB storage failed", e);
  }
};

export const playAzhan = async (style: AzhanStyle, volume: number) => {
  if (audioInstance) {
    audioInstance.pause();
    audioInstance = null;
  }

  // Try to load from IndexedDB cache
  const cachedData = await getCachedAudio(`azhan_${style}`);
  const source = cachedData || AZHAN_URLS[style];

  audioInstance = new Audio();
  audioInstance.src = source;
  audioInstance.volume = volume / 100;
  
  // Audio configuration for better background resilience
  audioInstance.preload = 'auto';
  
  try {
    await audioInstance.play();
    
    // If we played from a URL, try to cache it for next time (offline support)
    if (!cachedData && style !== AzhanStyle.TONE) {
      downloadAndCache(style);
    }
  } catch (err) {
    console.warn("Audio playback issue. Browser might be blocking autoplay.", err);
    // Fallback: If it's a "not allowed" error, we can't do much without user interaction
  }
};

const downloadAndCache = async (style: AzhanStyle) => {
  try {
    const targetUrl = AZHAN_URLS[style];
    // Use proxy for fetch to avoid CORS "Failed to fetch"
    const proxiedUrl = style === AzhanStyle.TONE ? targetUrl : `${CORS_PROXY}${encodeURIComponent(targetUrl)}`;
    
    const response = await fetch(proxiedUrl);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    
    const blob = await response.blob();
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64data = reader.result as string;
      await setCachedAudio(`azhan_${style}`, base64data);
      console.log(`Successfully cached ${style} Azhan in IndexedDB for offline use.`);
    };
    reader.readAsDataURL(blob);
  } catch (err) {
    // Silently log error, don't crash the app
    console.debug(`Caching skipped for ${style}: ${err instanceof Error ? err.message : 'Unknown error'}`);
  }
};

export const stopAudio = () => {
  if (audioInstance) {
    audioInstance.pause();
    audioInstance = null;
  }
};
