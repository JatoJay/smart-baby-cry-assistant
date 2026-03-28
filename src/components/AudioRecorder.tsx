'use client';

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
    <div className="flex flex-col items-center gap-6 p-6">
      <div className="relative">
        <button
          onClick={handleToggleRecording}
          className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
            isRecording
              ? 'bg-red-500 hover:bg-red-600 animate-pulse'
              : 'bg-primary hover:bg-blue-600'
          }`}
        >
          {isRecording ? (
            <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
              <rect x="6" y="6" width="12" height="12" rx="2" />
            </svg>
          ) : (
            <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
              <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
            </svg>
          )}
        </button>

        {isRecording && (
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
            <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full">
              {formatDuration(duration)}
            </span>
          </div>
        )}
      </div>

      <p className="text-lg font-medium text-gray-700">
        {isRecording ? t.recording : t.record}
      </p>

      {!isRecording && duration > 0 && (
        <p className="text-sm text-gray-500">
          {t.recording.replace('...', '')}: {formatDuration(duration)}
        </p>
      )}

      {audioUrl && !isRecording && (
        <div className="flex flex-col items-center gap-4 w-full max-w-sm">
          <audio src={audioUrl} controls className="w-full" />

          <div className="flex gap-4 w-full">
            <button
              onClick={resetRecording}
              className="flex-1 py-3 px-6 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl font-medium transition-colors"
            >
              {t.tryAgain}
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 py-3 px-6 bg-secondary hover:bg-green-600 text-white rounded-xl font-medium transition-colors"
            >
              {t.submit}
            </button>
          </div>
        </div>
      )}

      {!audioUrl && !isRecording && (
        <p className="text-sm text-gray-500 text-center max-w-xs">
          {language === 'en'
            ? 'Tap the button to record your baby\'s cry (max 10 seconds)'
            : 'Kanda buto kugira ngo ufate amajwi y\'amarira (ntarengwa amasegonda 10)'}
        </p>
      )}
    </div>
  );
}
