
import React from 'react';
import { DUAS } from '../constants';
import { AppTheme } from '../types';

interface DuaSectionProps {
  theme: AppTheme;
}

export const DuaSection: React.FC<DuaSectionProps> = ({ theme }) => {
  const isRamadanTheme = theme === AppTheme.RAMADAN_ANIMATED;

  return (
    <div className="space-y-6 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h2 className={`text-2xl font-bold ${isRamadanTheme ? 'text-amber-400' : 'text-emerald-700'}`}>Essential Duas</h2>
        <p className="text-xs opacity-60 mt-1">Spiritual Reminders for Daily Life</p>
      </div>

      {DUAS.map((dua) => (
        <div 
          key={dua.id}
          className={`p-6 rounded-[2.5rem] border transition-all ${
            isRamadanTheme 
              ? 'bg-slate-900/60 border-amber-900/20 shadow-xl' 
              : 'bg-white border-slate-100 shadow-sm'
          }`}
        >
          <div className={`text-xs font-bold uppercase tracking-widest mb-4 ${isRamadanTheme ? 'text-amber-500' : 'text-emerald-600'}`}>
            {dua.title}
          </div>
          
          <div className="text-right mb-6">
            <p className="font-amiri text-3xl leading-relaxed dir-rtl" style={{ direction: 'rtl' }}>
              {dua.arabic}
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-bold uppercase opacity-40 block mb-1">English</label>
              <p className="text-sm leading-relaxed opacity-90">{dua.english}</p>
            </div>
            <div className="pt-2 border-t border-slate-500/10">
              <label className="text-[10px] font-bold uppercase opacity-40 block mb-1">Tamil / தமிழ்</label>
              <p className="text-sm leading-relaxed opacity-90 font-medium">{dua.tamil}</p>
            </div>
          </div>
        </div>
      ))}

      <div className={`p-6 rounded-3xl text-center italic text-xs opacity-50 ${isRamadanTheme ? 'text-amber-200' : 'text-slate-600'}`}>
        "The most excellent worship is Dua." (Hadith)
      </div>
    </div>
  );
};
