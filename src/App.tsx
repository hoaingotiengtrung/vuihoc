import React, { useState, useEffect } from 'react';
import { ActiveTab } from './types';
import { Navbar } from './components/Navbar';
import { CourseLessonView } from './components/CourseLessonView';
import { GrammarSection } from './components/GrammarSection';
import { VocabularySection } from './components/VocabularySection';
import { PracticeSection } from './components/PracticeSection';
import { WritingPractice } from './components/WritingPractice';
import { AITutorSection } from './components/AITutorSection';
import { HSK1_VOCABULARY } from './data/vocabulary';
import { initVoices } from './utils/speech';
import { Sparkles, Bot, MessageSquare } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('course');
  const [showPinyin, setShowPinyin] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('hsk1_show_pinyin');
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  const [showVietnamese, setShowVietnamese] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('hsk1_show_vietnamese');
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  const [audioSpeed, setAudioSpeed] = useState<number>(0.85);

  // Stored state
  const [currentLessonNum, setCurrentLessonNum] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('hsk1_current_lesson');
      return saved ? parseInt(saved, 10) : 1;
    } catch {
      return 1;
    }
  });

  const [completedLessons, setCompletedLessons] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('hsk1_completed_lessons');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [learnedWords, setLearnedWords] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('hsk1_learned_words');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [favoriteWords, setFavoriteWords] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('hsk1_fav_words');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const handleSetShowPinyin = (val: boolean) => {
    setShowPinyin(val);
    try {
      localStorage.setItem('hsk1_show_pinyin', JSON.stringify(val));
    } catch {
      // ignore
    }
  };

  const handleSetShowVietnamese = (val: boolean) => {
    setShowVietnamese(val);
    try {
      localStorage.setItem('hsk1_show_vietnamese', JSON.stringify(val));
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    initVoices();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-800 flex flex-col font-sans selection:bg-rose-100 selection:text-rose-900 relative">
      {/* Top Sticky Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        showPinyin={showPinyin}
        setShowPinyin={handleSetShowPinyin}
        showVietnamese={showVietnamese}
        setShowVietnamese={handleSetShowVietnamese}
        audioSpeed={audioSpeed}
        setAudioSpeed={setAudioSpeed}
        learnedCount={learnedWords.length}
        totalWords={HSK1_VOCABULARY.length}
        completedLessonsCount={completedLessons.length}
      />

      {/* Main Tab Content */}
      <main className="flex-1 py-4 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full">
        {activeTab === 'course' && (
          <CourseLessonView
            currentLessonNum={currentLessonNum}
            setCurrentLessonNum={setCurrentLessonNum}
            completedLessons={completedLessons}
            setCompletedLessons={setCompletedLessons}
            showPinyin={showPinyin}
            showVietnamese={showVietnamese}
            audioSpeed={audioSpeed}
          />
        )}

        {activeTab === 'grammar' && (
          <GrammarSection
            showPinyin={showPinyin}
            showVietnamese={showVietnamese}
            audioSpeed={audioSpeed}
            onNavigateToPractice={() => setActiveTab('practice')}
          />
        )}

        {activeTab === 'vocab' && (
          <VocabularySection
            showPinyin={showPinyin}
            showVietnamese={showVietnamese}
            audioSpeed={audioSpeed}
            learnedWords={learnedWords}
            setLearnedWords={setLearnedWords}
            favoriteWords={favoriteWords}
            setFavoriteWords={setFavoriteWords}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeSection
            showPinyin={showPinyin}
            showVietnamese={showVietnamese}
            audioSpeed={audioSpeed}
          />
        )}

        {activeTab === 'writing' && (
          <WritingPractice
            showPinyin={showPinyin}
            showVietnamese={showVietnamese}
            audioSpeed={audioSpeed}
          />
        )}

        {activeTab === 'ai-tutor' && (
          <AITutorSection
            showPinyin={showPinyin}
            showVietnamese={showVietnamese}
            audioSpeed={audioSpeed}
          />
        )}
      </main>

      {/* Floating AI Tutor Icon (FAB) at Bottom Right */}
      {activeTab !== 'ai-tutor' && (
        <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50">
          <button
            id="fab-ai-tutor"
            onClick={() => {
              setActiveTab('ai-tutor');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white rounded-full shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/40 hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-white/80"
            title="Mở Gia sư AI Tiểu Ngữ để hỏi bài và giải đáp thắc mắc 24/7"
          >
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-xs">
                <Sparkles className="w-4 h-4 text-amber-200 animate-pulse" />
              </div>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 border-2 border-white rounded-full"></span>
            </div>
            <div className="text-left hidden xs:block">
              <span className="text-[11px] uppercase tracking-wider block font-medium text-amber-200 leading-none">
                Trợ giảng 24/7
              </span>
              <span className="text-xs sm:text-sm font-bold block leading-tight">
                Gia sư AI
              </span>
            </div>
          </button>
        </div>
      )}

      {/* Modern Clean Footer */}
      <footer className="bg-white border-t border-slate-100 py-6 mt-12 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-lg bg-rose-600 text-white font-bold flex items-center justify-center text-xs">
              吴
            </div>
            <span className="font-semibold text-slate-700">Tiếng Trung Hoài Ngô • Chuẩn HSK 1</span>
            <span className="text-slate-300">•</span>
            <span>15 Bài học, 14 Chuyên đề, 150 Từ vựng & AI Tiểu Ngữ</span>
          </div>

          <div className="flex items-center space-x-4">
            <button onClick={() => setActiveTab('course')} className="hover:text-rose-600 transition-colors font-medium text-rose-600">
              Giáo trình 15 Bài
            </button>
            <button onClick={() => setActiveTab('ai-tutor')} className="hover:text-rose-600 transition-colors font-medium">
              Gia sư AI
            </button>
            <button onClick={() => setActiveTab('practice')} className="hover:text-rose-600 transition-colors font-medium">
              Luyện đề thi
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
