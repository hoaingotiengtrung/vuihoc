import React from 'react';
import { ActiveTab } from '../types';
import { GraduationCap, BookOpen, Layers, CheckCircle2, Edit3, Sparkles, Volume2, Eye, EyeOff, Languages } from 'lucide-react';
import { HoaiNgoLogo } from './HoaiNgoLogo';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  showPinyin: boolean;
  setShowPinyin: (show: boolean) => void;
  showVietnamese: boolean;
  setShowVietnamese: (show: boolean) => void;
  audioSpeed: number;
  setAudioSpeed: (speed: number) => void;
  learnedCount: number;
  totalWords: number;
  completedLessonsCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  showPinyin,
  setShowPinyin,
  showVietnamese,
  setShowVietnamese,
  audioSpeed,
  setAudioSpeed,
  learnedCount,
  totalWords,
  completedLessonsCount = 0
}) => {
  const tabs = [
    {
      id: 'course' as ActiveTab,
      label: 'Giáo Trình 15 Bài',
      icon: GraduationCap,
      badge: completedLessonsCount > 0 ? `${completedLessonsCount}/15` : '15 Bài'
    },
    { id: 'grammar' as ActiveTab, label: 'Ngữ Pháp', icon: BookOpen, badge: '14 Đề' },
    { id: 'vocab' as ActiveTab, label: '150 Từ Vựng', icon: Layers, badge: `${learnedCount}/${totalWords}` },
    { id: 'practice' as ActiveTab, label: 'Luyện Tập', icon: CheckCircle2, badge: 'Đề Thi' },
    { id: 'writing' as ActiveTab, label: 'Tập Viết', icon: Edit3, badge: 'Nét Hán' },
    { id: 'ai-tutor' as ActiveTab, label: 'AI Gia Sư', icon: Sparkles, badge: 'Tiểu Ngữ' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-rose-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-13 sm:h-16 gap-1 sm:gap-3">
          {/* Logo & Brand - Prioritized and protected from truncation */}
          <div
            className="flex items-center space-x-1.5 sm:space-x-3 cursor-pointer select-none shrink-0"
            onClick={() => setActiveTab('course')}
            title="Trang chủ - Tiếng Trung Hoài Ngô"
          >
            <HoaiNgoLogo size={30} className="sm:w-10 sm:h-10 shrink-0 shadow-xs" />
            <div className="flex flex-col">
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-xs sm:text-lg text-slate-900 tracking-tight whitespace-nowrap">
                  Tiếng Trung Hoài Ngô
                </span>
                <span className="hidden md:inline-block px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-semibold bg-rose-50 text-rose-700 rounded-full border border-rose-200 shrink-0">
                  HSK 1
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden lg:block truncate">
                Luyện tập toàn diện • 15 bài học • Ngữ pháp • Flashcards • AI
              </p>
            </div>
          </div>

          {/* Quick Controls at the top - Super Compact & Guaranteed never truncated */}
          <div className="flex items-center space-x-1 sm:space-x-1.5 shrink-0">
            {/* Pinyin Toggle */}
            <button
              id="btn-toggle-pinyin"
              onClick={() => setShowPinyin(!showPinyin)}
              className={`flex items-center gap-1 px-1.5 sm:px-2.5 py-1 sm:py-1.5 rounded-lg text-xs transition-all shrink-0 select-none ${
                showPinyin
                  ? 'bg-rose-50 text-rose-700 border border-rose-300 font-bold shadow-2xs'
                  : 'bg-slate-100 text-slate-400 hover:bg-slate-200 border border-slate-200 line-through font-normal'
              }`}
              title={showPinyin ? "Pinyin: Đang BẬT (Bấm để ẩn)" : "Pinyin: Đang TẮT (Bấm để hiện)"}
            >
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${showPinyin ? 'bg-rose-600' : 'bg-slate-300'}`} />
              <span className="sm:hidden text-[11px] font-bold">Py</span>
              <span className="hidden sm:inline">Pinyin</span>
            </button>

            {/* Vietnamese Meaning Toggle */}
            <button
              id="btn-toggle-vietnamese"
              onClick={() => setShowVietnamese(!showVietnamese)}
              className={`flex items-center gap-1 px-1.5 sm:px-2.5 py-1 sm:py-1.5 rounded-lg text-xs transition-all shrink-0 select-none ${
                showVietnamese
                  ? 'bg-amber-50 text-amber-900 border border-amber-300 font-bold shadow-2xs'
                  : 'bg-slate-100 text-slate-400 hover:bg-slate-200 border border-slate-200 line-through font-normal'
              }`}
              title={showVietnamese ? "Tiếng Việt: Đang BẬT (Bấm để ẩn)" : "Tiếng Việt: Đang TẮT (Bấm để hiện)"}
            >
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${showVietnamese ? 'bg-amber-500' : 'bg-slate-300'}`} />
              <span className="sm:hidden text-[11px] font-bold">Việt</span>
              <span className="hidden sm:inline">Tiếng Việt</span>
            </button>

            {/* Audio Speed Cycle */}
            <button
              id="btn-toggle-audio-speed"
              onClick={() => {
                if (audioSpeed === 0.75) setAudioSpeed(0.85);
                else if (audioSpeed === 0.85) setAudioSpeed(1.0);
                else setAudioSpeed(0.75);
              }}
              className="flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2.5 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all border border-slate-200 shrink-0 select-none"
              title={`Tốc độ đọc: ${audioSpeed}x (Bấm để đổi 0.75x chậm / 0.85x vừa / 1.0x chuẩn)`}
            >
              <Volume2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-600 shrink-0" />
              <span className="font-mono">{audioSpeed}x</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="flex space-x-1 overflow-x-auto no-scrollbar py-1.5 sm:py-2 border-t border-slate-100 touch-pan-x">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`nav-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-1.5 sm:space-x-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                  isActive
                    ? 'bg-rose-600 text-white shadow-xs shadow-rose-200'
                    : 'text-slate-600 hover:text-rose-600 hover:bg-rose-50/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
