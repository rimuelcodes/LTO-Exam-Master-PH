import React from 'react';
import {
  BookOpen,
  Bookmark,
  ClipboardCheck,
  History,
  Home,
  LogOut,
} from 'lucide-react';
import type { AppView, LanguageMode } from '../types';
import { LtoEmblemSvg } from './RoadSignSvg';

interface NavbarProps {
  currentView: AppView;
  language: LanguageMode;
  bookmarkCount: number;
  onNavigate: (view: AppView) => void;
  onLanguageChange: (lang: LanguageMode) => void;
  onStartQuickExam: () => void;
  onRequestExitExam?: () => void;
}

export function Navbar({
  currentView,
  language,
  bookmarkCount,
  onNavigate,
  onLanguageChange,
  onStartQuickExam,
  onRequestExitExam,
}: NavbarProps) {
  const isTl = language === 'tl';

  // Distraction-Free Header when inside Active Exam
  if (currentView === 'exam') {
    return (
      <header className="fixed top-0 left-0 w-full z-50 bg-surface/95 backdrop-blur-xl border-b border-surface-container-high no-print">
        <div className="h-16 max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <LtoEmblemSvg className="w-8 h-8 shrink-0" />
            <span className="font-display font-bold text-base text-primary tracking-tight whitespace-nowrap truncate">
              {isTl ? 'LTO Active Simulator' : 'LTO Active Simulator'}
            </span>
          </div>

          <button
            type="button"
            onClick={onRequestExitExam}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold text-on-surface-variant hover:text-error hover:bg-error-container/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{isTl ? 'Lumabas sa Exam' : 'Exit Exam'}</span>
          </button>
        </div>
      </header>
    );
  }

  const navItems: {
    id: AppView;
    labelEn: string;
    labelTl: string;
    shortEn: string;
    shortTl: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'home', labelEn: 'Home', labelTl: 'Home', shortEn: 'Home', shortTl: 'Home', icon: Home },
    { id: 'study-guide', labelEn: 'Study Guide', labelTl: 'Gabay', shortEn: 'Study', shortTl: 'Gabay', icon: BookOpen },
    { id: 'config', labelEn: 'Mock Exam', labelTl: 'Mock Exam', shortEn: 'Exam', shortTl: 'Exam', icon: ClipboardCheck },
    { id: 'bookmarks', labelEn: 'Bookmarks', labelTl: 'Naka-save', shortEn: 'Saved', shortTl: 'Saved', icon: Bookmark },
    { id: 'history', labelEn: 'History', labelTl: 'Kasaysayan', shortEn: 'History', shortTl: 'Tala', icon: History },
  ];

  const activeNavId: AppView =
    currentView === 'results' ? 'history' : currentView;

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-surface/95 backdrop-blur-xl border-b border-surface-container-high no-print">
        <div className="h-16 max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
          >
            <LtoEmblemSvg className="w-8 h-8 shrink-0" />
            <span className="font-display font-extrabold text-[17px] text-primary tracking-tight whitespace-nowrap">
              LTO Exam Master PH
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6"
          >
            {navItems.map((item) => {
              const isActive = activeNavId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  <span>{isTl ? item.labelTl : item.labelEn}</span>
                  {item.id === 'bookmarks' && bookmarkCount > 0 && (
                    <span className="ml-1.5 text-xs font-mono tabular-nums text-secondary font-bold">
                      ({bookmarkCount})
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher & Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language toggle"
              className="flex items-center bg-surface-container p-0.5 rounded-lg"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  language === 'en'
                    ? 'bg-surface-container-lowest text-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('tl')}
                className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  language === 'tl'
                    ? 'bg-surface-container-lowest text-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                TL
              </button>
            </div>

            <button
              type="button"
              onClick={onStartQuickExam}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isTl ? 'Mag-Exam' : 'Start Exam'}
            </button>
          </div>
        </div>
      </header>

      {/* Compact Mobile Bottom Navigation (<= 56px, respects 15% sticky height cap) */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden fixed bottom-0 left-0 w-full z-50 bg-surface-container-lowest/95 backdrop-blur-xl border-t border-surface-container-high no-print"
      >
        <div className="grid grid-cols-5 h-14 items-center max-w-md mx-auto px-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNavId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 py-1 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-primary font-bold'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] leading-none whitespace-nowrap">
                  {isTl ? item.shortTl : item.shortEn}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
