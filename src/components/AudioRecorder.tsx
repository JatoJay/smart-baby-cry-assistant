import { useAudioRecorder } from '@/hooks/useAudioRecorder';
import { translations, Language } from '@/lib/translations';

interface AudioRecorderProps {
  language: Language;
  onRecordingComplete: (blob: Blob) => void;
}

export default function AudioRecorder({ language, onRecordingComplete }: AudioRecorderProps) {
  const t = translations[language];
  const {
    isRecording,
    audioBlob,
    audioUrl,
    duration,
    startRecording,
    stopRecording,
    resetRecording,
  } = useAudioRecorder();

  const handleToggleRecording = async () => {
    if (isRecording) {
      stopRecording();
    } else {
      await startRecording();
    }
  };

  const handleSubmit = () => {
    if (audioBlob) {
      onRecordingComplete(audioBlob);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center gap-4 sm:gap-8 p-4 sm:p-6">
      <div className="relative">
        {isRecording && (
          <>
            <div className="absolute inset-0 rounded-full bg-[#F5A3B5] animate-ripple" />
            <div className="absolute inset-0 rounded-full bg-[#F5A3B5] animate-ripple" style={{ animationDelay: '0.5s' }} />
            <div className="absolute inset-0 rounded-full bg-[#F5A3B5] animate-ripple" style={{ animationDelay: '1s' }} />
          </>
        )}

        <button
          onClick={handleToggleRecording}
          className={`relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full flex items-center justify-center transition-all duration-300 ${
            isRecording
              ? 'record-button recording animate-pulse-soft'
              : 'record-button hover:scale-105'
          }`}
        >
          <div className="absolute inset-1.5 sm:inset-2 rounded-full bg-white/30" />

          {isRecording ? (
            <div className="relative z-10 flex flex-col items-center">
              <svg className="w-8 h-8 sm:w-12 sm:h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                <rect x="6" y="6" width="12" height="12" rx="2" />
              </svg>
              <span className="text-white text-xs sm:text-sm font-medium mt-1">{formatDuration(duration)}</span>
            </div>
          ) : (
            <div className="relative z-10 flex flex-col items-center">
              <svg className="w-10 h-10 sm:w-14 sm:h-14 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
              </svg>
            </div>
          )}
        </button>

        <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 animate-bounce-soft">
          <span className="text-xl sm:text-3xl">🍼</span>
        </div>
        <div className="absolute -bottom-1 -left-1 sm:-bottom-2 sm:-left-2 animate-float" style={{ animationDelay: '0.5s' }}>
          <span className="text-lg sm:text-2xl">✨</span>
        </div>
      </div>

      <div className="text-center">
        <p className="text-lg sm:text-xl font-semibold text-gray-700">
          {isRecording ? t.recording : t.record}
        </p>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          {language === 'en'
            ? 'Tap to start recording'
            : 'Kanda kugira ngo utangire gufata amajwi'}
        </p>
      </div>

      {audioUrl && !isRecording && (
        <div className="w-full max-w-xs sm:max-w-sm baby-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 space-y-3 sm:space-y-4">
          <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
            <span className="text-xl sm:text-2xl animate-wiggle">🎵</span>
            <span className="font-medium text-sm sm:text-base text-gray-600">
              {language === 'en' ? 'Recording Ready' : 'Amajwi yiteguye'}
            </span>
          </div>

          <audio src={audioUrl} controls className="w-full rounded-lg sm:rounded-xl" />

          <div className="flex gap-2 sm:gap-3 w-full pt-1 sm:pt-2">
            <button
              onClick={resetRecording}
              className="flex-1 py-2.5 sm:py-3 px-3 sm:px-4 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl sm:rounded-2xl font-medium transition-all flex items-center justify-center gap-1.5 sm:gap-2 text-sm sm:text-base"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span className="hidden xs:inline">{t.tryAgain}</span>
              <span className="xs:hidden">Retry</span>
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 py-2.5 sm:py-3 px-3 sm:px-4 baby-button text-white rounded-xl sm:rounded-2xl font-medium flex items-center justify-center gap-1.5 sm:gap-2 text-sm sm:text-base"
            >
              <span className="text-base sm:text-lg">🔍</span>
              {t.submit}
            </button>
          </div>
        </div>
      )}

      {!audioUrl && !isRecording && (
        <div className="baby-card rounded-xl sm:rounded-2xl p-3 sm:p-4 max-w-[280px] sm:max-w-xs text-center">
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-gray-500">
            <span className="text-lg sm:text-xl">💡</span>
            <p className="text-xs sm:text-sm">
              {language === 'en'
                ? 'Record 5-10 seconds of your baby\'s cry'
                : 'Fata amasegonda 5-10 y\'amarira y\'umwana wawe'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
