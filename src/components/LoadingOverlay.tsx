'use client';

import { translations, Language } from '@/lib/translations';

interface LoadingOverlayProps {
  language: Language;
}

export default function LoadingOverlay({ language }: LoadingOverlayProps) {
  const t = translations[language];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 flex flex-col items-center gap-4 max-w-sm mx-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-primary/30 rounded-full animate-spin border-t-primary" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl">👶</span>
          </div>
        </div>
        <p className="text-lg font-medium text-gray-700">{t.analyzing}</p>
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}
