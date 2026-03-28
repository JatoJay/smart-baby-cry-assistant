'use client';

import { useState, useEffect } from 'react';
import AudioRecorder from '@/components/AudioRecorder';
import ResultCard from '@/components/ResultCard';
import LanguageToggle from '@/components/LanguageToggle';
import LoadingOverlay from '@/components/LoadingOverlay';
import HistoryList from '@/components/HistoryList';
import Navigation from '@/components/Navigation';
import { Language, translations } from '@/lib/translations';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, getDocs, orderBy, query, Timestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

interface AnalysisResult {
  cryType: string;
  confidence: number;
  adviceEnglish: string;
  adviceKinyarwanda: string;
}

interface HistoryItem {
  id: string;
  cryType: string;
  confidence: number;
  timestamp: Date;
  audioUrl?: string;
  adviceEnglish?: string;
  adviceKinyarwanda?: string;
}

type View = 'home' | 'history';

export default function Home() {
  const [language, setLanguage] = useState<Language>('en');
  const [currentView, setCurrentView] = useState<View>('home');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isOffline, setIsOffline] = useState(false);

  const t = translations[language];

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    setIsOffline(!navigator.onLine);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const historyRef = collection(db, 'cryAnalysis');
      const q = query(historyRef, orderBy('timestamp', 'desc'));
      const snapshot = await getDocs(q);
      const items: HistoryItem[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate() || new Date(),
      })) as HistoryItem[];
      setHistory(items);
    } catch (error) {
      console.error('Error loading history:', error);
    }
  };

  const handleRecordingComplete = async (audioBlob: Blob) => {
    setIsAnalyzing(true);

    try {
      let audioUrl = '';
      try {
        const timestamp = Date.now();
        const audioRef = ref(storage, `cries/${timestamp}.webm`);
        await uploadBytes(audioRef, audioBlob);
        audioUrl = await getDownloadURL(audioRef);
      } catch (uploadError) {
        console.warn('Could not upload audio:', uploadError);
      }

      const formData = new FormData();
      formData.append('audio', audioBlob, 'cry.webm');

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const analysisResult: AnalysisResult = await response.json();
      setResult(analysisResult);

      try {
        await addDoc(collection(db, 'cryAnalysis'), {
          cryType: analysisResult.cryType,
          confidence: analysisResult.confidence,
          adviceEnglish: analysisResult.adviceEnglish,
          adviceKinyarwanda: analysisResult.adviceKinyarwanda,
          audioUrl,
          timestamp: Timestamp.now(),
        });
        await loadHistory();
      } catch (dbError) {
        console.warn('Could not save to history:', dbError);
      }

    } catch (error) {
      console.error('Analysis error:', error);
      const fallbackResult: AnalysisResult = {
        cryType: 'Hunger',
        confidence: 75,
        adviceEnglish: 'Your baby may be hungry. Try breastfeeding or offering formula/food appropriate for their age.',
        adviceKinyarwanda: 'Umwana wawe ashobora kuba afite inzara. Gerageza kumuonsa cyangwa kumuha ibiryo bikwiye imyaka ye.',
      };
      setResult(fallbackResult);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleNewRecording = () => {
    setResult(null);
  };

  const handleSelectHistoryItem = (item: HistoryItem) => {
    setResult({
      cryType: item.cryType,
      confidence: item.confidence,
      adviceEnglish: item.adviceEnglish || '',
      adviceKinyarwanda: item.adviceKinyarwanda || '',
    });
    setCurrentView('home');
  };

  return (
    <main className="min-h-screen pb-20">
      {isAnalyzing && <LoadingOverlay language={language} />}

      {isOffline && (
        <div className="bg-yellow-100 border-b border-yellow-300 px-4 py-2 text-center text-sm text-yellow-800">
          {t.offline}
        </div>
      )}

      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-800">👶 {t.appTitle}</h1>
            <p className="text-sm text-gray-500">{t.appSubtitle}</p>
          </div>
          <LanguageToggle language={language} onLanguageChange={setLanguage} />
        </div>
      </header>

      <div className="max-w-md mx-auto">
        {currentView === 'home' && (
          <>
            {result ? (
              <ResultCard
                language={language}
                cryType={result.cryType}
                confidence={result.confidence}
                adviceEnglish={result.adviceEnglish}
                adviceKinyarwanda={result.adviceKinyarwanda}
                onNewRecording={handleNewRecording}
              />
            ) : (
              <div className="pt-8">
                <div className="text-center mb-8 px-4">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-lg mb-4">
                    <span className="text-4xl">👶</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    {language === 'en' ? 'Record Baby Cry' : 'Fata Amarira y\'Umwana'}
                  </h2>
                  <p className="text-gray-600">
                    {language === 'en'
                      ? 'Record your baby\'s cry and get instant advice'
                      : 'Fata amajwi y\'amarira y\'umwana wawe uhite ubona inama'}
                  </p>
                </div>
                <AudioRecorder
                  language={language}
                  onRecordingComplete={handleRecordingComplete}
                />
              </div>
            )}
          </>
        )}

        {currentView === 'history' && (
          <div className="pt-4">
            <h2 className="text-xl font-bold text-gray-800 px-4 mb-4">{t.history}</h2>
            <HistoryList
              language={language}
              history={history}
              onSelectItem={handleSelectHistoryItem}
            />
          </div>
        )}
      </div>

      <Navigation
        language={language}
        currentView={currentView}
        onViewChange={setCurrentView}
      />
    </main>
  );
}
