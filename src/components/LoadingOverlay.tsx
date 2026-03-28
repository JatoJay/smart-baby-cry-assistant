import { translations, Language } from '@/lib/translations';

interface LoadingOverlayProps {
  language: Language;
}

export default function LoadingOverlay({ language }: LoadingOverlayProps) {
  const t = translations[language];

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#FFF0F3]/95 to-[#E8F4FC]/95 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="baby-card rounded-2xl sm:rounded-3xl p-6 sm:p-10 flex flex-col items-center gap-4 sm:gap-6 max-w-xs sm:max-w-sm mx-4 relative overflow-hidden">
        <div className="absolute top-2 left-4 sm:top-4 sm:left-6 animate-float text-lg sm:text-2xl">⭐</div>
        <div className="absolute top-4 right-5 sm:top-6 sm:right-8 animate-bounce-soft text-base sm:text-xl" style={{ animationDelay: '0.3s' }}>✨</div>
        <div className="absolute bottom-4 left-5 sm:bottom-6 sm:left-8 animate-wiggle text-sm sm:text-lg">🌙</div>
        <div className="absolute bottom-2 right-4 sm:bottom-4 sm:right-6 animate-float text-base sm:text-xl" style={{ animationDelay: '0.6s' }}>💫</div>

        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-[#F5A3B5]/20 animate-ripple" />
          <div className="absolute inset-0 rounded-full bg-[#A8C5F7]/20 animate-ripple" style={{ animationDelay: '0.7s' }} />

          <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-[#FFD1DC] to-[#F5A3B5] flex items-center justify-center relative">
            <div className="absolute inset-1.5 sm:inset-2 rounded-full bg-white/30" />
            <span className="text-4xl sm:text-5xl animate-bounce-soft relative z-10">👶</span>
          </div>
        </div>

        <div className="text-center space-y-1 sm:space-y-2">
          <p className="text-lg sm:text-xl font-bold text-gray-700">{t.analyzing}</p>
          <p className="text-xs sm:text-sm text-gray-500">
            {language === 'en'
              ? 'Understanding your baby\'s needs'
              : 'Kumva ibyo umwana wawe akeneye'}
          </p>
        </div>

        <div className="flex gap-1.5 sm:gap-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-gradient-to-r from-[#7C9EE5] to-[#F5A3B5]"
              style={{
                animation: 'bounce-soft 1s ease-in-out infinite',
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ))}
        </div>

        <div className="flex gap-2 sm:gap-3 mt-1 sm:mt-2">
          <span className="text-xl sm:text-2xl animate-wiggle">🍼</span>
          <span className="text-xl sm:text-2xl animate-bounce-soft" style={{ animationDelay: '0.2s' }}>🧸</span>
          <span className="text-xl sm:text-2xl animate-float" style={{ animationDelay: '0.4s' }}>🎀</span>
        </div>
      </div>
    </div>
  );
}
