'use client';

import { translations, Language, getCryTypeLabel } from '@/lib/translations';

interface ResultCardProps {
  language: Language;
  cryType: string;
  confidence: number;
  adviceEnglish: string;
  adviceKinyarwanda: string;
  onNewRecording: () => void;
}

export default function ResultCard({
  language,
  cryType,
  confidence,
  adviceEnglish,
  adviceKinyarwanda,
  onNewRecording,
}: ResultCardProps) {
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

  const getCryColor = (type: string) => {
    const colors: Record<string, string> = {
      hunger: 'bg-orange-100 border-orange-300 text-orange-700',
      pain: 'bg-red-100 border-red-300 text-red-700',
      discomfort: 'bg-yellow-100 border-yellow-300 text-yellow-700',
      sleepy: 'bg-purple-100 border-purple-300 text-purple-700',
    };
    return colors[type.toLowerCase()] || 'bg-gray-100 border-gray-300 text-gray-700';
  };

  return (
    <div className="w-full max-w-md mx-auto p-4">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-primary to-secondary p-6 text-center">
          <h2 className="text-2xl font-bold text-white">{t.result}</h2>
        </div>

        <div className="p-6 space-y-6">
          <div className={`p-4 rounded-xl border-2 ${getCryColor(cryType)} text-center`}>
            <span className="text-4xl mb-2 block">{getCryIcon(cryType)}</span>
            <p className="text-sm font-medium opacity-75">{t.cryType}</p>
            <p className="text-2xl font-bold">{getCryTypeLabel(cryType, language)}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-sm font-medium text-gray-500 mb-2">{t.confidence}</p>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                  style={{ width: `${confidence}%` }}
                />
              </div>
              <span className="text-lg font-bold text-gray-700">{confidence}%</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-calm-blue p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">🇬🇧</span>
                <p className="text-sm font-medium text-blue-700">English</p>
              </div>
              <p className="text-gray-700">{adviceEnglish}</p>
            </div>

            <div className="bg-calm-green p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">🇷🇼</span>
                <p className="text-sm font-medium text-green-700">Kinyarwanda</p>
              </div>
              <p className="text-gray-700">{adviceKinyarwanda}</p>
            </div>
          </div>

          <button
            onClick={onNewRecording}
            className="w-full py-4 bg-primary hover:bg-blue-600 text-white rounded-xl font-medium transition-colors"
          >
            {t.newRecording}
          </button>
        </div>
      </div>
    </div>
  );
}
