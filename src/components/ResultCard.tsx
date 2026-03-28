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
      pain: '🩹',
      discomfort: '😿',
      sleepy: '🌙',
    };
    return icons[type.toLowerCase()] || '👶';
  };

  const getCryEmoji = (type: string) => {
    const emojis: Record<string, string> = {
      hunger: '🥄',
      pain: '💕',
      discomfort: '🧸',
      sleepy: '⭐',
    };
    return emojis[type.toLowerCase()] || '✨';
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

  const getCryBg = (type: string) => {
    const bgs: Record<string, string> = {
      hunger: 'bg-[#FFF9E6]',
      pain: 'bg-[#FFF0F3]',
      discomfort: 'bg-[#F5F0FA]',
      sleepy: 'bg-[#E8F4FC]',
    };
    return bgs[type.toLowerCase()] || 'bg-[#E8F8ED]';
  };

  return (
    <div className="w-full max-w-md mx-auto p-2 sm:p-4">
      <div className="baby-card rounded-2xl sm:rounded-3xl overflow-hidden">
        <div className={`bg-gradient-to-r ${getCryGradient(cryType)} p-4 sm:p-6 text-center relative overflow-hidden`}>
          <div className="absolute top-1 left-2 sm:top-2 sm:left-4 animate-float text-lg sm:text-2xl">🌟</div>
          <div className="absolute top-2 right-3 sm:top-4 sm:right-6 animate-bounce-soft text-base sm:text-xl" style={{ animationDelay: '0.3s' }}>✨</div>
          <div className="absolute bottom-1 left-4 sm:bottom-2 sm:left-8 animate-wiggle text-sm sm:text-lg">{getCryEmoji(cryType)}</div>

          <div className="relative z-10">
            <span className="text-4xl sm:text-5xl mb-2 sm:mb-3 block animate-bounce-soft">{getCryIcon(cryType)}</span>
            <h2 className="text-xl sm:text-2xl font-bold text-white drop-shadow-sm">{t.result}</h2>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-3 sm:space-y-5">
          <div className={`${getCryBg(cryType)} p-3 sm:p-5 rounded-xl sm:rounded-2xl text-center border-2 border-white/50`}>
            <p className="text-xs sm:text-sm font-medium text-gray-500 mb-0.5 sm:mb-1">{t.cryType}</p>
            <p className="text-xl sm:text-2xl font-bold text-gray-700">{getCryTypeLabel(cryType, language)}</p>
          </div>

          <div className="bg-white/80 p-3 sm:p-4 rounded-xl sm:rounded-2xl">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <p className="text-xs sm:text-sm font-medium text-gray-500">{t.confidence}</p>
              <div className="flex items-center gap-1">
                <span className="text-base sm:text-lg font-bold text-[#7C9EE5]">{confidence}%</span>
                <span className="text-base sm:text-lg">💪</span>
              </div>
            </div>
            <div className="h-3 sm:h-4 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${getCryGradient(cryType)} transition-all duration-1000 rounded-full`}
                style={{ width: `${confidence}%` }}
              />
            </div>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <div className="bg-[#E8F4FC] p-3 sm:p-5 rounded-xl sm:rounded-2xl border border-[#A8C5F7]/30">
              <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                <span className="text-lg sm:text-xl">🇬🇧</span>
                <p className="text-xs sm:text-sm font-semibold text-[#5B7FC7]">English</p>
              </div>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{adviceEnglish}</p>
            </div>

            <div className="bg-[#E8F8ED] p-3 sm:p-5 rounded-xl sm:rounded-2xl border border-[#B8E6C8]/30">
              <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                <span className="text-lg sm:text-xl">🇷🇼</span>
                <p className="text-xs sm:text-sm font-semibold text-[#4A9E68]">Kinyarwanda</p>
              </div>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{adviceKinyarwanda}</p>
            </div>
          </div>

          <button
            onClick={onNewRecording}
            className="w-full py-3 sm:py-4 baby-button text-white rounded-xl sm:rounded-2xl font-semibold flex items-center justify-center gap-2 mt-1 sm:mt-2 text-sm sm:text-base"
          >
            <span className="text-lg sm:text-xl">🎤</span>
            {t.newRecording}
          </button>
        </div>
      </div>
    </div>
  );
}
