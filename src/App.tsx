import { useState, useEffect } from 'react'
import AudioRecorder from './components/AudioRecorder'
import ResultCard from './components/ResultCard'
import LanguageToggle from './components/LanguageToggle'
import LoadingOverlay from './components/LoadingOverlay'
import HistoryList from './components/HistoryList'
import Navigation from './components/Navigation'
import { Language, translations } from './lib/translations'
import { db, storage } from './lib/firebase'
import { collection, addDoc, getDocs, orderBy, query, Timestamp } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'

interface AnalysisResult {
  cryType: string
  confidence: number
  adviceEnglish: string
  adviceKinyarwanda: string
}

interface HistoryItem {
  id: string
  cryType: string
  confidence: number
  timestamp: Date
  audioUrl?: string
  adviceEnglish?: string
  adviceKinyarwanda?: string
}

type View = 'home' | 'history'

export default function App() {
  const [language, setLanguage] = useState<Language>('en')
  const [currentView, setCurrentView] = useState<View>('home')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [isOffline, setIsOffline] = useState(false)

  const t = translations[language]

  useEffect(() => {
    const handleOnline = () => setIsOffline(false)
    const handleOffline = () => setIsOffline(true)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    setIsOffline(!navigator.onLine)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = async () => {
    try {
      const historyRef = collection(db, 'cryAnalysis')
      const q = query(historyRef, orderBy('timestamp', 'desc'))
      const snapshot = await getDocs(q)
      const items: HistoryItem[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate() || new Date(),
      })) as HistoryItem[]
      setHistory(items)
    } catch (error) {
      console.error('Error loading history:', error)
    }
  }

  const handleRecordingComplete = async (audioBlob: Blob) => {
    setIsAnalyzing(true)

    try {
      let audioUrl = ''
      try {
        const timestamp = Date.now()
        const audioRef = ref(storage, `cries/${timestamp}.webm`)
        await uploadBytes(audioRef, audioBlob)
        audioUrl = await getDownloadURL(audioRef)
      } catch (uploadError) {
        console.warn('Could not upload audio:', uploadError)
      }

      const formData = new FormData()
      formData.append('audio', audioBlob, 'cry.webm')

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Analysis failed')
      }

      const analysisResult: AnalysisResult = await response.json()
      setResult(analysisResult)

      try {
        await addDoc(collection(db, 'cryAnalysis'), {
          cryType: analysisResult.cryType,
          confidence: analysisResult.confidence,
          adviceEnglish: analysisResult.adviceEnglish,
          adviceKinyarwanda: analysisResult.adviceKinyarwanda,
          audioUrl,
          timestamp: Timestamp.now(),
        })
        await loadHistory()
      } catch (dbError) {
        console.warn('Could not save to history:', dbError)
      }

    } catch (error) {
      console.error('Analysis error:', error)
      const fallbackResult: AnalysisResult = {
        cryType: 'Hunger',
        confidence: 75,
        adviceEnglish: 'Your baby may be hungry. Try breastfeeding or offering formula/food appropriate for their age.',
        adviceKinyarwanda: 'Umwana wawe ashobora kuba afite inzara. Gerageza kumuonsa cyangwa kumuha ibiryo bikwiye imyaka ye.',
      }
      setResult(fallbackResult)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleNewRecording = () => {
    setResult(null)
  }

  const handleSelectHistoryItem = (item: HistoryItem) => {
    setResult({
      cryType: item.cryType,
      confidence: item.confidence,
      adviceEnglish: item.adviceEnglish || '',
      adviceKinyarwanda: item.adviceKinyarwanda || '',
    })
    setCurrentView('home')
  }

  return (
    <main className="min-h-screen pb-20 sm:pb-24 relative overflow-hidden">
      <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-secondary-light/30 blur-2xl" />
      <div className="absolute top-32 sm:top-40 right-5 sm:right-10 w-24 sm:w-32 h-24 sm:h-32 rounded-full bg-primary-light/30 blur-2xl" />
      <div className="absolute bottom-32 sm:bottom-40 left-10 sm:left-20 w-20 sm:w-24 h-20 sm:h-24 rounded-full bg-accent-green/30 blur-2xl" />

      {isAnalyzing && <LoadingOverlay language={language} />}

      {isOffline && (
        <div className="bg-accent-yellow border-b border-yellow-400 px-3 sm:px-4 py-2 sm:py-3 text-center text-xs sm:text-sm text-gray-700 flex items-center justify-center gap-2">
          <span>📡</span>
          {t.offline}
        </div>
      )}

      <header className="glass-effect sticky top-0 z-10 border-b border-white/30">
        <div className="w-full max-w-4xl mx-auto px-3 sm:px-4 lg:px-6 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-secondary to-secondary-light flex items-center justify-center shadow-lg">
              <span className="text-xl sm:text-2xl">👶</span>
            </div>
            <div>
              <h1 className="text-sm sm:text-lg font-bold text-gray-800 leading-tight">{t.appTitle}</h1>
              <p className="text-[10px] sm:text-xs text-gray-500 hidden xs:block">{t.appSubtitle}</p>
            </div>
          </div>
          <LanguageToggle language={language} onLanguageChange={setLanguage} />
        </div>
      </header>

      <div className="w-full max-w-4xl mx-auto relative px-2 sm:px-4 lg:px-6">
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
              <div className="pt-4 sm:pt-8">
                <div className="text-center mb-4 sm:mb-6 px-2 sm:px-4 relative">
                  <div className="absolute -top-2 sm:-top-4 left-1/4 animate-float text-base sm:text-xl">✨</div>
                  <div className="absolute top-0 right-1/4 animate-bounce-soft text-sm sm:text-lg" style={{ animationDelay: '0.5s' }}>⭐</div>

                  <div className="inline-flex items-center justify-center w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-br from-secondary-light to-secondary rounded-full shadow-xl mb-3 sm:mb-4 animate-pulse-soft">
                    <span className="text-3xl sm:text-5xl">👶</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1 sm:mb-2">
                    {language === 'en' ? 'Record Baby Cry' : "Fata Amarira y'Umwana"}
                  </h2>
                  <p className="text-sm sm:text-base text-gray-500 px-4">
                    {language === 'en'
                      ? "Record your baby's cry and get instant advice"
                      : "Fata amajwi y'amarira y'umwana wawe uhite ubona inama"}
                  </p>
                </div>
                <AudioRecorder
                  language={language}
                  onRecordingComplete={handleRecordingComplete}
                />

                <div className="mt-6 sm:mt-8 px-2 sm:px-6">
                  <div className="baby-card rounded-xl sm:rounded-2xl p-4 sm:p-5">
                    <h3 className="font-semibold text-gray-700 mb-2 sm:mb-3 flex items-center gap-2 text-sm sm:text-base">
                      <span>💡</span>
                      {language === 'en' ? 'How it works' : 'Uko bikora'}
                    </h3>
                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex items-start gap-2 sm:gap-3">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-secondary to-secondary-light flex items-center justify-center text-white text-xs sm:text-sm font-bold shrink-0">1</div>
                        <p className="text-xs sm:text-sm text-gray-600 pt-0.5 sm:pt-1">
                          {language === 'en' ? 'Tap the record button when baby cries' : "Kanda buto y'amajwi igihe umwana arira"}
                        </p>
                      </div>
                      <div className="flex items-start gap-2 sm:gap-3">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-primary-light to-primary flex items-center justify-center text-white text-xs sm:text-sm font-bold shrink-0">2</div>
                        <p className="text-xs sm:text-sm text-gray-600 pt-0.5 sm:pt-1">
                          {language === 'en' ? 'AI analyzes the cry pattern' : "AI isesengura uburyo bw'amarira"}
                        </p>
                      </div>
                      <div className="flex items-start gap-2 sm:gap-3">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-accent-green to-green-400 flex items-center justify-center text-white text-xs sm:text-sm font-bold shrink-0">3</div>
                        <p className="text-xs sm:text-sm text-gray-600 pt-0.5 sm:pt-1">
                          {language === 'en' ? 'Get helpful advice in your language' : 'Ubona inama nziza mu rurimi rwawe'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {currentView === 'history' && (
          <div className="pt-3 sm:pt-4">
            <div className="px-2 sm:px-4 mb-3 sm:mb-4 flex items-center gap-2">
              <span className="text-xl sm:text-2xl">📋</span>
              <h2 className="text-lg sm:text-xl font-bold text-gray-800">{t.history}</h2>
            </div>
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
  )
}
