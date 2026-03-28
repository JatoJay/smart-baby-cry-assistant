'use client';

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
      pain: '😢',
      discomfort: '😣',
      sleepy: '😴',
    };
    return icons[type.toLowerCase()] || '👶';
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat(language === 'rw' ? 'rw-RW' : 'en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date);
  };

  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <span className="text-6xl mb-4">📝</span>
        <p className="text-lg font-medium text-gray-500">{t.noHistory}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 p-4">
      {history.map((item) => (
        <button
          key={item.id}
          onClick={() => onSelectItem(item)}
          className="w-full bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow flex items-center gap-4 text-left"
        >
          <span className="text-3xl">{getCryIcon(item.cryType)}</span>
          <div className="flex-1">
            <p className="font-semibold text-gray-800">
              {getCryTypeLabel(item.cryType, language)}
            </p>
            <p className="text-sm text-gray-500">{formatDate(item.timestamp)}</p>
          </div>
          <div className="text-right">
            <span className="text-lg font-bold text-primary">{item.confidence}%</span>
          </div>
        </button>
      ))}
    </div>
  );
}
