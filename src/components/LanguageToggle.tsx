'use client';

import { Language } from '@/lib/translations';

interface LanguageToggleProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function LanguageToggle({ language, onLanguageChange }: LanguageToggleProps) {
  return (
    <div className="flex items-center gap-2 bg-white rounded-full p-1 shadow-md">
      <button
        onClick={() => onLanguageChange('en')}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
          language === 'en'
            ? 'bg-primary text-white'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        🇬🇧 EN
      </button>
      <button
        onClick={() => onLanguageChange('rw')}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
          language === 'rw'
            ? 'bg-secondary text-white'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        🇷🇼 RW
      </button>
    </div>
  );
}
