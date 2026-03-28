import { translations, Language } from '@/lib/translations';

type View = 'home' | 'history';

interface NavigationProps {
  language: Language;
  currentView: View;
  onViewChange: (view: View) => void;
}

export default function Navigation({ language, currentView, onViewChange }: NavigationProps) {
  const t = translations[language];

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass-effect border-t border-white/30 shadow-lg safe-area-bottom">
      <div className="flex justify-around items-center h-16 sm:h-20 max-w-4xl mx-auto px-2 sm:px-4">
        <button
          onClick={() => onViewChange('home')}
          className={`flex flex-col items-center gap-0.5 sm:gap-1 px-4 sm:px-8 py-2 sm:py-3 rounded-xl sm:rounded-2xl transition-all ${
            currentView === 'home'
              ? 'bg-gradient-to-r from-[#7C9EE5] to-[#A8C5F7] text-white shadow-lg scale-105'
              : 'text-gray-500 hover:text-gray-700 hover:bg-white/50'
          }`}
        >
          <span className="text-xl sm:text-2xl">{currentView === 'home' ? '🏠' : '🏡'}</span>
          <span className="text-[10px] sm:text-xs font-semibold">{t.home}</span>
        </button>

        <div className="flex flex-col items-center -mt-6 sm:-mt-8">
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-[#F5A3B5] to-[#FFD1DC] flex items-center justify-center shadow-lg border-3 sm:border-4 border-white">
            <span className="text-2xl sm:text-3xl">👶</span>
          </div>
        </div>

        <button
          onClick={() => onViewChange('history')}
          className={`flex flex-col items-center gap-0.5 sm:gap-1 px-4 sm:px-8 py-2 sm:py-3 rounded-xl sm:rounded-2xl transition-all ${
            currentView === 'history'
              ? 'bg-gradient-to-r from-[#7C9EE5] to-[#A8C5F7] text-white shadow-lg scale-105'
              : 'text-gray-500 hover:text-gray-700 hover:bg-white/50'
          }`}
        >
          <span className="text-xl sm:text-2xl">{currentView === 'history' ? '📋' : '📝'}</span>
          <span className="text-[10px] sm:text-xs font-semibold">{t.history}</span>
        </button>
      </div>
    </nav>
  );
}
