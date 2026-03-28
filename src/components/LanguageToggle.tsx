import { Language } from '@/lib/translations';

interface LanguageToggleProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function LanguageToggle({ language, onLanguageChange }: LanguageToggleProps) {
  return (
    <div className="flex items-center gap-0.5 sm:gap-1 bg-white/80 rounded-full p-0.5 sm:p-1 shadow-md border border-white/50">
      <button
        onClick={() => onLanguageChange('en')}
        className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center gap-0.5 sm:gap-1 ${
          language === 'en'
            ? 'bg-gradient-to-r from-[#7C9EE5] to-[#A8C5F7] text-white shadow-sm'
            : 'text-gray-500 hover:bg-gray-100'
        }`}
      >
        <span className="text-sm sm:text-base">🇬🇧</span>
        <span className="hidden xs:inline text-xs sm:text-sm">EN</span>
      </button>
      <button
        onClick={() => onLanguageChange('rw')}
        className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center gap-0.5 sm:gap-1 ${
          language === 'rw'
            ? 'bg-gradient-to-r from-[#B8E6C8] to-[#8FD4A8] text-white shadow-sm'
            : 'text-gray-500 hover:bg-gray-100'
        }`}
      >
        <span className="text-sm sm:text-base">🇷🇼</span>
        <span className="hidden xs:inline text-xs sm:text-sm">RW</span>
      </button>
    </div>
  );
}
