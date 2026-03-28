import { translations, Language, getCryTypeLabel } from '@/lib/translations';

interface HistoryItem {
  id: string;
  cryType: string;
  confidence: number;
  timestamp: Date;
  audioUrl?: string;
}

interface HistoryListProps {
  language: Language;
  history: HistoryItem[];
  onSelectItem: (item: HistoryItem) => void;
}

export default function HistoryList({ language, history, onSelectItem }: HistoryListProps) {
  const t = translations[language];

  const getCryIcon = (type: string) => {
    const icons: Record<string, string> = {
      hunger: '🍼',
      pain: '🩹',
      discomfort: '😿',
      sleepy: '🌙',
    };
    return icons[type.toLowerCase()] || '👶';
  };

  const getCryGradient = (type: string) => {
    const gradients: Record<string, string> = {
      hunger: 'from-[#FFE5A0] to-[#FFCB80]',
      pain: 'from-[#FFD1DC] to-[#F5A3B5]',
      discomfort: 'from-[#D4B8E8] to-[#B89FD4]',
      sleepy: 'from-[#A8C5F7] to-[#7C9EE5]',
    };
    return gradients[type.toLowerCase()] || 'from-[#B8E6C8] to-[#8FD4A8]';
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat(language === 'rw' ? 'rw-RW' : 'en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date);
  };

  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 sm:py-16 text-center px-4">
        <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#FFD1DC] to-[#F5A3B5] flex items-center justify-center mb-4 sm:mb-6 animate-bounce-soft">
          <span className="text-3xl sm:text-5xl">📝</span>
        </div>
        <p className="text-lg sm:text-xl font-semibold text-gray-600 mb-1 sm:mb-2">{t.noHistory}</p>
        <p className="text-xs sm:text-sm text-gray-400">
          {language === 'en'
            ? 'Start by recording your baby\'s cry'
            : 'Tangira ufata amajwi y\'amarira y\'umwana wawe'}
        </p>
        <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
          <span className="text-xl sm:text-2xl animate-wiggle">🍼</span>
          <span className="text-xl sm:text-2xl animate-float" style={{ animationDelay: '0.2s' }}>🧸</span>
          <span className="text-xl sm:text-2xl animate-bounce-soft" style={{ animationDelay: '0.4s' }}>🎀</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2 sm:space-y-3 p-2 sm:p-4">
      {history.map((item, index) => (
        <button
          key={item.id}
          onClick={() => onSelectItem(item)}
          className="w-full baby-card rounded-xl sm:rounded-2xl p-3 sm:p-4 hover:shadow-lg transition-all flex items-center gap-2 sm:gap-4 text-left hover:scale-[1.02]"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br ${getCryGradient(item.cryType)} flex items-center justify-center shadow-md shrink-0`}>
            <span className="text-lg sm:text-2xl">{getCryIcon(item.cryType)}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-sm sm:text-base text-gray-700 truncate">
              {getCryTypeLabel(item.cryType, language)}
            </p>
            <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1 truncate">{formatDate(item.timestamp)}</p>
          </div>
          <div className="text-right flex flex-col items-end gap-0.5 sm:gap-1 shrink-0">
            <span className="text-base sm:text-lg font-bold text-[#7C9EE5]">{item.confidence}%</span>
            <span className="text-[10px] sm:text-xs text-gray-400 hidden xs:block">
              {language === 'en' ? 'confidence' : 'icyizere'}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}
