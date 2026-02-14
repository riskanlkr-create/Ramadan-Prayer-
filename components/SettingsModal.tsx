
import React, { useState } from 'react';
import { DISTRICTS } from '../constants';
import { AppSettings, AzhanStyle, AppTheme, PrayerName } from '../types';
import { playAzhan, stopAudio } from '../services/audioService';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  isRamadan: boolean;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, settings, updateSettings, isRamadan }) => {
  const [isTesting, setIsTesting] = useState(false);

  if (!isOpen) return null;

  const handleTestSound = async () => {
    setIsTesting(true);
    await playAzhan(settings.azhanStyle, settings.volume);
    setTimeout(() => {
      stopAudio();
      setIsTesting(false);
    }, 5000); // Test for 5 seconds
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className={`w-full max-w-md rounded-t-[2.5rem] p-8 shadow-2xl transition-all animate-in slide-in-from-bottom duration-300 ${
        isRamadan ? 'bg-slate-900 text-amber-50' : 'bg-white text-slate-900'
      }`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Settings</h2>
          <button onClick={onClose} className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="space-y-5 overflow-y-auto max-h-[65vh] pb-8 pr-1">
          {/* Theme Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider opacity-60 mb-2">App Theme</label>
            <div className="grid grid-cols-3 gap-2">
              {Object.values(AppTheme).map(t => (
                <button
                  key={t}
                  onClick={() => updateSettings({ theme: t })}
                  className={`py-2 px-1 text-[10px] font-bold rounded-xl border-2 transition-all ${
                    settings.theme === t 
                      ? 'border-emerald-500 bg-emerald-500/10' 
                      : 'border-slate-100 dark:border-slate-800'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Time Format Toggle */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
            <span className="font-bold">24-Hour Format</span>
            <button 
              onClick={() => updateSettings({ is24Hour: !settings.is24Hour })}
              className={`w-12 h-6 rounded-full transition-colors relative ${settings.is24Hour ? 'bg-emerald-500' : 'bg-slate-300'}`}
            >
              <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${settings.is24Hour ? 'translate-x-6' : ''}`}></div>
            </button>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider opacity-60 mb-2">District</label>
            <select 
              value={settings.districtId}
              onChange={(e) => updateSettings({ districtId: e.target.value })}
              className={`w-full p-4 rounded-2xl border transition-colors outline-none focus:ring-2 ${
                isRamadan 
                  ? 'bg-slate-800 border-slate-700 text-amber-50 focus:ring-amber-500/50' 
                  : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-emerald-500/50'
              }`}
            >
              {DISTRICTS.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-bold uppercase tracking-wider opacity-60">Azhan Style</label>
              <button 
                onClick={handleTestSound}
                disabled={isTesting}
                className={`text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1 transition-all ${
                  isTesting ? 'opacity-50' : 'bg-emerald-500/20 text-emerald-500'
                }`}
              >
                <i className={`fas ${isTesting ? 'fa-spinner fa-spin' : 'fa-play'}`}></i>
                {isTesting ? 'Playing...' : 'Test Sound'}
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {[AzhanStyle.MAKKA, AzhanStyle.MADINA, AzhanStyle.TONE].map((style) => (
                <button
                  key={style}
                  onClick={() => updateSettings({ azhanStyle: style })}
                  className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
                    settings.azhanStyle === style
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : 'border-slate-100 dark:border-slate-800'
                  }`}
                >
                  <span className="font-medium">{style}</span>
                  {settings.azhanStyle === style && <i className="fas fa-check-circle text-emerald-500"></i>}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-bold uppercase tracking-wider opacity-60">Volume</label>
              <span className="text-xs font-mono">{settings.volume}%</span>
            </div>
            <input 
              type="range" min="0" max="100" value={settings.volume}
              onChange={(e) => updateSettings({ volume: parseInt(e.target.value) })}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>
        </div>

        <button 
          onClick={onClose}
          className="w-full py-4 rounded-2xl font-bold bg-emerald-600 text-white shadow-lg mt-4 active:scale-95 transition-transform"
        >
          Save Settings
        </button>
      </div>
    </div>
  );
};
