/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  AppView,
  ExamCategory,
  ExamConfig,
  ExamSessionResult,
  LanguageMode,
  Question,
} from './types';
import { ADD_CODE_TRANSITIONS, EXAM_TRACKS } from './data/examCatalog';
import { buildExamDeck, LTO_QUESTIONS } from './data/questions';
import { Navbar } from './components/Navbar';
import { LandingView } from './components/LandingView';
import { DashboardView } from './components/DashboardView';
import { ExamConfigView } from './components/ExamConfigView';
import { ActiveExamView } from './components/ActiveExamView';
import { ExamResultsView } from './components/ExamResultsView';
import { StudyGuideView } from './components/StudyGuideView';
import { BookmarksView } from './components/BookmarksView';
import { HistoryView } from './components/HistoryView';
import { LtoEmblemSvg } from './components/RoadSignSvg';

const STORAGE_KEYS = {
  history: 'lto_exam_master_history_prod_v1',
  bookmarks: 'lto_exam_master_bookmarks_prod_v1',
  language: 'lto_exam_master_lang_prod_v1',
  learnerName: 'lto_exam_master_learner_prod_v1',
};

function loadJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [learnerName, setLearnerName] = useState<string>(() =>
    loadJsonStorage<string>(STORAGE_KEYS.learnerName, '')
  );
  const [currentView, setCurrentView] = useState<AppView>(() =>
    loadJsonStorage<string>(STORAGE_KEYS.learnerName, '').trim()
      ? 'home'
      : 'landing'
  );
  const [configCategory, setConfigCategory] = useState<ExamCategory>('non-prof');
  const [language, setLanguage] = useState<LanguageMode>(() =>
    loadJsonStorage<LanguageMode>(STORAGE_KEYS.language, 'en')
  );
  const [history, setHistory] = useState<ExamSessionResult[]>(() =>
    loadJsonStorage<ExamSessionResult[]>(STORAGE_KEYS.history, [])
  );
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    loadJsonStorage<string[]>(STORAGE_KEYS.bookmarks, [])
  );

  // Active exam runtime state
  const [activeConfig, setActiveConfig] = useState<ExamConfig | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [activeSessionKey, setActiveSessionKey] = useState(0);
  const [exitModalOpen, setExitModalOpen] = useState(false);

  // Selected result to inspect
  const [selectedResult, setSelectedResult] =
    useState<ExamSessionResult | null>(null);

  // Persist user data
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.bookmarks,
        JSON.stringify(bookmarkedIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.language,
        JSON.stringify(language)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.learnerName,
        JSON.stringify(learnerName)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [learnerName]);

  // Smooth scroll to top on view transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView, activeSessionKey]);

  // Aggregate unique missed question IDs across history
  const missedQuestionIds = useMemo(() => {
    const missed = new Set<string>();
    history.forEach((session) => {
      session.questionIds.forEach((qid) => {
        const q = LTO_QUESTIONS.find((item) => item.id === qid);
        if (q && session.answers[qid] !== q.correctOptionId) {
          missed.add(qid);
        }
      });
    });
    return Array.from(missed);
  }, [history]);

  const handleToggleBookmark = useCallback((questionId: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [questionId, ...prev]
    );
  }, []);

  const handleLaunchExam = useCallback(
    (config: ExamConfig) => {
      const deck = buildExamDeck(config, missedQuestionIds);
      setActiveConfig({
        ...config,
        itemCount: deck.length,
      });
      setActiveQuestions(deck);
      setActiveSessionKey((k) => k + 1);
      setExitModalOpen(false);
      setCurrentView('exam');
    },
    [missedQuestionIds]
  );

  const handleOpenConfig = useCallback((category: ExamCategory = 'non-prof') => {
    setConfigCategory(category);
    setCurrentView('config');
  }, []);

  const handleStartQuick10 = useCallback(() => {
    handleLaunchExam({
      category: 'non-prof',
      mode: 'study',
      language,
      poolMode: 'official',
      itemCount: 10,
      timeLimitMinutes: 15,
      passingPercentage: 80,
      customTitle:
        language === 'tl'
          ? 'Daily Quick 10 Study Drill'
          : 'Daily Quick 10 Study Drill',
    });
  }, [handleLaunchExam, language]);

  const handleStartWeakDrill = useCallback(() => {
    if (missedQuestionIds.length > 0) {
      handleLaunchExam({
        category: 'non-prof',
        mode: 'study',
        language,
        poolMode: 'weak',
        itemCount: missedQuestionIds.length,
        timeLimitMinutes: 20,
        passingPercentage: 80,
        customQuestionIds: missedQuestionIds,
        customTitle:
          language === 'tl'
            ? 'Pagsasanay sa Maling Tanong (Weak Area Drill)'
            : 'Weak Area Remediation Drill',
      });
    } else {
      const rowAndSafetyPool = LTO_QUESTIONS.filter(
        (q) => q.domain === 'right-of-way' || q.domain === 'vehicle-safety'
      ).map((q) => q.id);
      for (let i = rowAndSafetyPool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [rowAndSafetyPool[i], rowAndSafetyPool[j]] = [
          rowAndSafetyPool[j],
          rowAndSafetyPool[i],
        ];
      }
      const rowAndSafety = rowAndSafetyPool.slice(0, 10);
      handleLaunchExam({
        category: 'non-prof',
        mode: 'study',
        language,
        poolMode: 'core',
        itemCount: rowAndSafety.length,
        timeLimitMinutes: 20,
        passingPercentage: 80,
        customQuestionIds: rowAndSafety,
        customTitle: 'Right of Way & Emergency Handling Drill',
      });
    }
  }, [handleLaunchExam, language, missedQuestionIds]);

  const handleStartSignsDrill = useCallback(() => {
    handleLaunchExam({
      category: 'signs',
      mode: 'study',
      language,
      poolMode: 'official',
      itemCount: 15,
      timeLimitMinutes: 20,
      passingPercentage: 80,
      customTitle:
        language === 'tl'
          ? 'Mga Senyas Trapiko Drill (15 Tanong)'
          : 'Philippine Road Signs & Markings Drill (15 Items)',
    });
  }, [handleLaunchExam, language]);

  const handleLaunchCoreModule = useCallback(
    (category: ExamCategory) => {
      const track =
        EXAM_TRACKS.find((t) => t.id === category) || EXAM_TRACKS[1];
      handleLaunchExam({
        category,
        transition: category === 'add-code' ? 'A-to-B' : undefined,
        mode: 'study',
        language,
        poolMode: 'core',
        itemCount: track.officialItems,
        timeLimitMinutes: track.timeLimitMinutes,
        passingPercentage: track.passingPercentage,
        customTitle: `${language === 'tl' ? track.title.tl : track.title.en} (PDF Core Set)`,
      });
    },
    [handleLaunchExam, language]
  );

  const handlePracticeMissed = useCallback(
    (missedIds: string[], title: string) => {
      handleLaunchExam({
        category: 'non-prof',
        mode: 'study',
        language,
        poolMode: 'weak',
        itemCount: missedIds.length,
        timeLimitMinutes: Math.max(10, missedIds.length * 2),
        passingPercentage: 80,
        customQuestionIds: missedIds,
        customTitle: title,
      });
    },
    [handleLaunchExam, language]
  );

  const handlePracticeBookmarks = useCallback(() => {
    if (bookmarkedIds.length === 0) return;
    handleLaunchExam({
      category: 'non-prof',
      mode: 'study',
      language,
      poolMode: 'core',
      itemCount: bookmarkedIds.length,
      timeLimitMinutes: Math.max(10, bookmarkedIds.length * 2),
      passingPercentage: 80,
      customQuestionIds: bookmarkedIds,
      customTitle:
        language === 'tl'
          ? 'Pagsasanay sa Naka-save na Tanong'
          : 'Bookmarked Questions Study Drill',
    });
  }, [bookmarkedIds, handleLaunchExam, language]);

  const handleRetakeResult = useCallback(
    (result: ExamSessionResult) => {
      const track =
        EXAM_TRACKS.find((t) => t.id === result.category) || EXAM_TRACKS[1];
      const transitionMeta = result.transition
        ? ADD_CODE_TRANSITIONS.find((tr) => tr.id === result.transition)
        : undefined;

      handleLaunchExam({
        category: result.category,
        transition: result.transition,
        mode: result.mode,
        language,
        poolMode: 'official',
        itemCount: result.totalItems,
        timeLimitMinutes: transitionMeta
          ? transitionMeta.timeLimitMinutes
          : track.timeLimitMinutes,
        passingPercentage: result.passingPercentage,
        customTitle: result.title,
      });
    },
    [handleLaunchExam, language]
  );

  const handleCompleteExam = useCallback((result: ExamSessionResult) => {
    setHistory((prev) => [result, ...prev]);
    setSelectedResult(result);
    setCurrentView('results');
  }, []);

  const handleConfirmExitExam = useCallback(() => {
    setExitModalOpen(false);
    setCurrentView('home');
  }, []);

  const handleCompleteOnboarding = useCallback(
    (name: string, targetCategory?: ExamCategory) => {
      setLearnerName(name);
      if (targetCategory) {
        setConfigCategory(targetCategory);
        setCurrentView('config');
      } else {
        setCurrentView('home');
      }
    },
    []
  );

  const isTl = language === 'tl';

  if (currentView === 'landing') {
    return (
      <LandingView
        initialName={learnerName}
        language={language}
        onLanguageChange={setLanguage}
        onSubmitName={handleCompleteOnboarding}
        onContinueGuest={() => setCurrentView('home')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface font-sans antialiased">
      <Navbar
        currentView={currentView}
        language={language}
        bookmarkCount={bookmarkedIds.length}
        onNavigate={(view) => {
          if (view === 'config') {
            setConfigCategory('non-prof');
          }
          setCurrentView(view);
        }}
        onLanguageChange={setLanguage}
        onStartQuickExam={() => handleOpenConfig('non-prof')}
        onRequestExitExam={() => setExitModalOpen(true)}
      />

      <main className="flex-1 pt-16 pb-16 lg:pb-0">
        {currentView === 'home' && (
          <DashboardView
            language={language}
            history={history}
            learnerName={learnerName}
            onLearnerNameChange={setLearnerName}
            onLanguageChange={setLanguage}
            onOpenConfig={handleOpenConfig}
            onStartQuick10={handleStartQuick10}
            onStartWeakDrill={handleStartWeakDrill}
            onOpenStudyGuide={() => setCurrentView('study-guide')}
          />
        )}

        {currentView === 'config' && (
          <ExamConfigView
            key={configCategory}
            initialCategory={configCategory}
            language={language}
            missedCount={missedQuestionIds.length}
            onLanguageChange={setLanguage}
            onBack={() => setCurrentView('home')}
            onLaunchExam={handleLaunchExam}
          />
        )}

        {currentView === 'exam' && activeConfig && (
          <ActiveExamView
            key={activeSessionKey}
            config={activeConfig}
            questions={activeQuestions}
            language={language}
            bookmarkedIds={bookmarkedIds}
            exitModalOpen={exitModalOpen}
            onCloseExitModal={() => setExitModalOpen(false)}
            onConfirmExit={handleConfirmExitExam}
            onLanguageChange={setLanguage}
            onToggleBookmark={handleToggleBookmark}
            onCompleteExam={handleCompleteExam}
          />
        )}

        {currentView === 'results' && selectedResult && (
          <ExamResultsView
            result={selectedResult}
            language={language}
            learnerName={learnerName}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={handleToggleBookmark}
            onRetake={handleRetakeResult}
            onPracticeMissed={handlePracticeMissed}
            onBackDashboard={() => setCurrentView('home')}
            onViewHistory={() => setCurrentView('history')}
          />
        )}

        {currentView === 'study-guide' && (
          <StudyGuideView
            language={language}
            onStartSignsDrill={handleStartSignsDrill}
            onLaunchCoreModule={handleLaunchCoreModule}
            onOpenConfig={() => handleOpenConfig('non-prof')}
          />
        )}

        {currentView === 'bookmarks' && (
          <BookmarksView
            language={language}
            bookmarkedIds={bookmarkedIds}
            onRemoveBookmark={handleToggleBookmark}
            onPracticeBookmarks={handlePracticeBookmarks}
            onOpenConfig={() => handleOpenConfig('non-prof')}
          />
        )}

        {currentView === 'history' && (
          <HistoryView
            language={language}
            history={history}
            onInspectResult={(session) => {
              setSelectedResult(session);
              setCurrentView('results');
            }}
            onClearHistory={() => setHistory([])}
            onStartNewExam={() => handleOpenConfig('non-prof')}
          />
        )}
      </main>

      {/* Institutional Footer (hidden during distraction-free exam & print) */}
      {currentView !== 'exam' && currentView !== 'config' && (
        <footer className="bg-surface-container-low border-t border-surface-container-high py-8 px-4 sm:px-6 no-print">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-3 max-w-xl">
              <LtoEmblemSvg className="w-8 h-8 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-display font-bold text-sm text-primary">
                  LTO Exam Master PH
                </p>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {isTl
                    ? 'Malayang reviewer batay sa Filipino Driver’s Manual, RA 4136, RA 10930, at mga pamantayan ng LTMS. Hindi opisyal na pag-aari ng LTO.'
                    : 'Independent theoretical driving reviewer modeled on the Filipino Driver’s Manual, RA 4136, RA 10930, and LTMS exam benchmarks. Not affiliated with the Land Transportation Office.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-on-surface-variant">
              <button
                type="button"
                onClick={() => handleOpenConfig('tdc')}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                TDC
              </button>
              <button
                type="button"
                onClick={() => handleOpenConfig('non-prof')}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Non-Prof
              </button>
              <button
                type="button"
                onClick={() => handleOpenConfig('prof')}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Prof DL
              </button>
              <button
                type="button"
                onClick={() => handleOpenConfig('add-code')}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Add DL Code
              </button>
              <button
                type="button"
                onClick={() => handleOpenConfig('cde')}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                CDE Renewal
              </button>
              <button
                type="button"
                onClick={() => setCurrentView('study-guide')}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                {isTl ? 'Mga Senyas' : 'Road Signs'}
              </button>
              <button
                type="button"
                onClick={() => setCurrentView('landing')}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                {isTl ? 'Palitan ang Pangalan' : 'Change Examinee'}
              </button>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
