import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Flag,
  Grid2x2,
  Lightbulb,
  Scale,
  Timer,
  Volume2,
  VolumeX,
  X,
  XCircle,
} from 'lucide-react';
import type {
  ExamConfig,
  ExamSessionResult,
  LanguageMode,
  Question,
} from '../types';
import { RoadSignVisual } from './RoadSignSvg';

interface ActiveExamViewProps {
  config: ExamConfig;
  questions: Question[];
  language: LanguageMode;
  bookmarkedIds: string[];
  exitModalOpen: boolean;
  onCloseExitModal: () => void;
  onConfirmExit: () => void;
  onLanguageChange: (lang: LanguageMode) => void;
  onToggleBookmark: (questionId: string) => void;
  onCompleteExam: (result: ExamSessionResult) => void;
}

export function ActiveExamView({
  config,
  questions,
  language,
  bookmarkedIds,
  exitModalOpen,
  onCloseExitModal,
  onConfirmExit,
  onLanguageChange,
  onToggleBookmark,
  onCompleteExam,
}: ActiveExamViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showGridModal, setShowGridModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const isSimulation = config.mode === 'simulation';
  const hasStrictTimer = isSimulation && config.timeLimitMinutes > 0;
  const totalLimitSeconds = config.timeLimitMinutes * 60;
  const remainingSeconds = hasStrictTimer
    ? Math.max(0, totalLimitSeconds - elapsedSeconds)
    : 0;
  const isTl = language === 'tl';
  const isDual = language === 'dual';

  const currentQuestion = questions[currentIndex];
  const selectedAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isFlagged = currentQuestion ? flaggedIds.includes(currentQuestion.id) : false;
  const isBookmarked = currentQuestion
    ? bookmarkedIds.includes(currentQuestion.id)
    : false;

  const answeredCount = useMemo(
    () => Object.keys(answers).length,
    [answers]
  );

  // Build final graded result
  const finalizeExam = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    let correctCount = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctOptionId) {
        correctCount += 1;
      }
    });

    const totalItems = questions.length;
    const missedCount = totalItems - correctCount;
    const scorePercent =
      totalItems > 0 ? Math.round((correctCount / totalItems) * 1000) / 10 : 0;
    const passed = scorePercent >= config.passingPercentage;

    const result: ExamSessionResult = {
      id: `session-${Date.now()}`,
      referenceCode: `LTMS-${config.category.toUpperCase()}-${new Date().getFullYear()}-${String(
        Math.floor(10000 + Math.random() * 89999)
      )}`,
      timestamp: new Date().toISOString(),
      category: config.category,
      transition: config.transition,
      title: config.customTitle || config.category.toUpperCase(),
      mode: config.mode,
      totalItems,
      correctCount,
      missedCount,
      scorePercent,
      passingPercentage: config.passingPercentage,
      passed,
      durationSeconds: Math.max(1, elapsedSeconds),
      timeLimitSeconds: totalLimitSeconds,
      questionIds: questions.map((q) => q.id),
      answers,
      flaggedIds,
    };

    onCompleteExam(result);
  }, [
    answers,
    config,
    elapsedSeconds,
    flaggedIds,
    onCompleteExam,
    questions,
    totalLimitSeconds,
  ]);

  // Countdown / Elapsed Timer
  useEffect(() => {
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // Auto-submit if countdown reaches zero in Timed Simulation Mode
  useEffect(() => {
    if (hasStrictTimer && remainingSeconds === 0 && elapsedSeconds > 0) {
      finalizeExam();
    }
  }, [hasStrictTimer, remainingSeconds, elapsedSeconds, finalizeExam]);

  // Cancel speech on unmount or question change
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [currentIndex, language]);

  // Keyboard shortcuts (A-D / 1-4 to select, ArrowLeft / ArrowRight to navigate)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showGridModal || showSubmitModal || exitModalOpen) return;
      if (!currentQuestion) return;

      if (e.key === 'ArrowRight' && currentIndex < questions.length - 1) {
        setCurrentIndex((i) => i + 1);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex((i) => i - 1);
      } else {
        const keyMap: Record<string, 'A' | 'B' | 'C' | 'D'> = {
          '1': 'A',
          '2': 'B',
          '3': 'C',
          '4': 'D',
          a: 'A',
          b: 'B',
          c: 'C',
          d: 'D',
        };
        const opt = keyMap[e.key.toLowerCase()];
        if (opt) {
          setAnswers((prev) => {
            // In Study Mode, lock once answered so user sees immediate feedback cleanly
            if (!isSimulation && prev[currentQuestion.id]) return prev;
            return { ...prev, [currentQuestion.id]: opt };
          });
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    currentIndex,
    currentQuestion,
    exitModalOpen,
    isSimulation,
    questions.length,
    showGridModal,
    showSubmitModal,
  ]);

  const handleSelectOption = (optionId: 'A' | 'B' | 'C' | 'D') => {
    if (!currentQuestion) return;
    // In Study Mode, once an option is clicked for that item, keep immediate evaluation visible
    if (!isSimulation && answers[currentQuestion.id]) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  };

  const handleToggleFlag = () => {
    if (!currentQuestion) return;
    setFlaggedIds((prev) =>
      prev.includes(currentQuestion.id)
        ? prev.filter((id) => id !== currentQuestion.id)
        : [...prev, currentQuestion.id]
    );
  };

  const handleSpeak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !currentQuestion) {
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const textToRead = isTl
      ? currentQuestion.prompt.tl
      : currentQuestion.prompt.en;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = isTl ? 'fil-PH' : 'en-US';
    utterance.rate = 0.96;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const formatClock = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  if (!currentQuestion) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <p className="text-base font-semibold text-primary">No questions available for this session.</p>
        <button
          type="button"
          onClick={onConfirmExit}
          className="px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-bold cursor-pointer"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);
  const showStudyFeedback = !isSimulation && Boolean(selectedAnswer);
  const isTimerLow = hasStrictTimer && remainingSeconds <= 300; // <= 5 minutes

  return (
    <div className="flex flex-col w-full pb-28">
      <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 pt-5 space-y-5">
        {/* Top Utility & Progress Header Bar */}
        <section className="bg-surface-container-lowest border border-surface-container-high rounded-xl p-4 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Left: Question Count & Progress */}
            <div className="min-w-0 space-y-1.5">
              <div className="flex items-center flex-wrap gap-2">
                <span className="font-display font-bold text-base text-primary font-mono tabular-nums">
                  {isTl ? 'Tanong' : 'Question'} {currentIndex + 1} / {questions.length}
                </span>
                <span className="text-xs text-on-surface-variant font-medium truncate">
                  · {config.customTitle || config.category.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-36 sm:w-44 h-1.5 rounded-full bg-surface-container overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <span className="text-xs font-mono tabular-nums text-on-surface-variant font-semibold">
                  {answeredCount}/{questions.length} {isTl ? 'nasagutan' : 'answered'}
                </span>
              </div>
            </div>

            {/* Center: Timer Display */}
            <div
              className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg self-start md:self-center ${
                isTimerLow
                  ? 'bg-error-container text-on-error-container'
                  : 'bg-surface-container-low text-primary'
              }`}
            >
              <Timer
                className={`w-4 h-4 shrink-0 ${
                  isTimerLow ? 'text-error' : 'text-secondary'
                }`}
              />
              <div className="leading-none">
                <p className="font-mono font-bold text-base tabular-nums">
                  {hasStrictTimer
                    ? formatClock(remainingSeconds)
                    : formatClock(elapsedSeconds)}
                </p>
                <p className="text-[10px] font-semibold opacity-75 mt-0.5">
                  {hasStrictTimer
                    ? isTl
                      ? 'Natitirang Oras'
                      : 'Time Remaining'
                    : isSimulation
                    ? isTl
                      ? 'Untimed (LTMS Portal)'
                      : 'Untimed (LTMS Portal)'
                    : isTl
                    ? 'Study Mode (Untimed)'
                    : 'Study Mode (Untimed)'}
                </p>
              </div>
            </div>

            {/* Right: Tools (Read Aloud, Mid-Exam Language Switch, Flag, Bookmark) */}
            <div className="flex items-center flex-wrap gap-1.5">
              <button
                type="button"
                onClick={handleSpeak}
                aria-label={isSpeaking ? 'Stop reading aloud' : 'Read question aloud'}
                className={`h-9 px-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isSpeaking
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container hover:bg-surface-container-high text-primary'
                }`}
              >
                {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                <span className="hidden sm:inline">{isSpeaking ? 'Stop' : 'Listen'}</span>
              </button>

              {/* Seamless Mid-Exam EN / TL / Dual Switcher */}
              <div
                role="group"
                aria-label="Mid-exam language switch"
                className="inline-flex rounded-lg bg-surface-container p-0.5"
              >
                {(
                  [
                    { id: 'en', label: 'EN' },
                    { id: 'tl', label: 'TL' },
                    { id: 'dual', label: 'EN+TL' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onLanguageChange(item.id)}
                    className={`px-2 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                      language === item.id
                        ? 'bg-surface-container-lowest text-primary shadow-xs'
                        : 'text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleToggleFlag}
                aria-pressed={isFlagged}
                className={`h-9 px-2.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isFlagged
                    ? 'bg-secondary-container text-on-secondary-fixed'
                    : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-primary'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {isFlagged
                    ? isTl
                      ? 'May Flag'
                      : 'Flagged'
                    : isTl
                    ? 'I-flag'
                    : 'Flag'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onToggleBookmark(currentQuestion.id)}
                aria-pressed={isBookmarked}
                aria-label={isBookmarked ? 'Remove bookmark' : 'Save to bookmarks'}
                className={`h-9 px-2.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                  isBookmarked
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-primary'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* Primary Question Card */}
        <section className="bg-surface-container-lowest border border-surface-container-high rounded-xl p-5 sm:p-7 shadow-xs space-y-5">
          {/* Legal Reference Metadata (Clean Unboxed Text) */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-on-surface-variant pb-3 border-b border-surface-container">
            <span className="font-bold text-primary inline-flex flex-wrap items-center gap-1.5">
              {currentQuestion.codeLabel && (
                <span className="px-2 py-0.5 rounded bg-primary text-on-primary font-mono text-[11px] font-bold">
                  {currentQuestion.codeLabel}
                </span>
              )}
              <Scale className="w-3.5 h-3.5 text-secondary shrink-0" />
              <span>
                {currentQuestion.dpwhCode ? `DPWH ${currentQuestion.dpwhCode} · ` : ''}
                {currentQuestion.lawCitation}
              </span>
            </span>
            <span className="font-mono text-[11px] uppercase">
              {isSimulation ? 'Simulation Mode' : 'Study Mode'}
            </span>
          </div>

          {/* Inline SVG Sign or Intersection Visual */}
          {currentQuestion.visualId && (
            <div className="p-5 rounded-xl bg-surface-container-low flex flex-col items-center justify-center text-center gap-2.5">
              <RoadSignVisual
                visualId={currentQuestion.visualId}
                className="w-36 h-36 drop-shadow-xs"
              />
              {currentQuestion.visualCaption && (
                <p className="text-xs font-semibold text-on-surface-variant">
                  {isTl
                    ? currentQuestion.visualCaption.tl
                    : currentQuestion.visualCaption.en}
                </p>
              )}
            </div>
          )}

          {/* Question Prompt (EN / TL / Dual) */}
          <div className="space-y-2">
            <h1 className="font-display font-bold text-lg sm:text-xl text-primary leading-snug">
              {isTl ? currentQuestion.prompt.tl : currentQuestion.prompt.en}
            </h1>
            {isDual && (
              <p className="text-sm text-on-surface-variant italic leading-relaxed">
                “{currentQuestion.prompt.tl}”
              </p>
            )}
          </div>
        </section>

        {/* Multiple-Choice Option Cards */}
        <fieldset className="space-y-3">
          <legend className="sr-only">Choose the best answer</legend>
          {currentQuestion.options.map((option) => {
            const isSelected = selectedAnswer === option.id;
            const isCorrect = option.id === currentQuestion.correctOptionId;

            let cardStyle =
              'bg-surface-container-lowest border border-surface-container-high hover:border-primary/40 shadow-xs';
            let badgeStyle = 'bg-surface-container-low text-on-surface-variant';
            let statusLabel: string | null = null;

            if (showStudyFeedback) {
              if (isCorrect) {
                cardStyle =
                  'bg-tertiary-fixed/25 border-2 border-tertiary shadow-xs';
                badgeStyle = 'bg-tertiary text-on-tertiary';
                statusLabel = isTl ? 'Tamang Sagot' : 'Correct Answer';
              } else if (isSelected && !isCorrect) {
                cardStyle =
                  'bg-error-container/40 border-2 border-error shadow-xs';
                badgeStyle = 'bg-error text-on-error';
                statusLabel = isTl ? 'Iyong Sagot (Mali)' : 'Your Answer (Incorrect)';
              } else {
                cardStyle =
                  'bg-surface-container-lowest border border-surface-container opacity-70';
              }
            } else if (isSelected) {
              cardStyle =
                'bg-primary-fixed/30 border-2 border-primary shadow-sm';
              badgeStyle = 'bg-primary text-on-primary';
            }

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleSelectOption(option.id)}
                disabled={showStudyFeedback}
                className={`w-full text-left flex items-start gap-4 p-4 rounded-xl transition-all cursor-pointer disabled:cursor-default ${cardStyle}`}
              >
                <span
                  className={`w-8 h-8 rounded-full font-display font-bold text-sm flex items-center justify-center shrink-0 transition-colors ${badgeStyle}`}
                >
                  {option.id}
                </span>

                <div className="flex-1 min-w-0 space-y-1">
                  {statusLabel && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold ${
                        isCorrect ? 'text-tertiary' : 'text-error'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5" />
                      )}
                      {statusLabel}
                    </span>
                  )}
                  <p className="text-sm sm:text-[15px] font-medium text-on-surface leading-snug">
                    {isTl ? option.tl : option.en}
                  </p>
                  {isDual && (
                    <p className="text-xs text-on-surface-variant italic">
                      {option.tl}
                    </p>
                  )}
                </div>

                {!showStudyFeedback && isSelected && (
                  <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                )}
              </button>
            );
          })}
        </fieldset>

        {/* Study Mode: Instant Legal Rationale Box */}
        {showStudyFeedback && (
          <section className="rounded-xl bg-primary-fixed/30 border border-primary/15 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-primary font-display font-bold text-sm">
                <Scale className="w-4 h-4 text-secondary" />
                <span>
                  {isTl
                    ? 'Paliwanag ng LTO Instructor at Batayan sa Batas'
                    : 'LTO Driving Instructor Explanation & Legal Citation'}
                </span>
              </div>
              <span className="text-xs font-mono font-semibold text-on-primary-fixed-variant">
                {currentQuestion.lawCitation}
              </span>
            </div>

            <p className="text-sm text-on-primary-fixed leading-relaxed">
              {isTl ? currentQuestion.explanation.tl : currentQuestion.explanation.en}
            </p>
            {isDual && (
              <p className="text-xs text-on-primary-fixed-variant italic leading-relaxed">
                {currentQuestion.explanation.tl}
              </p>
            )}

            <div className="pt-2 border-t border-primary/10 flex items-start gap-2 text-xs font-semibold text-primary">
              <Lightbulb className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
              <span>
                {isTl ? 'Tandaan: ' : 'Rule of Thumb: '}
                {isTl ? currentQuestion.ruleOfThumb.tl : currentQuestion.ruleOfThumb.en}
              </span>
            </div>
          </section>
        )}

        {/* Simulation Mode Reminder Note */}
        {isSimulation && (
          <div className="bg-surface-container-low rounded-xl p-4 flex items-start gap-3 text-xs text-on-surface-variant">
            <Lightbulb className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-primary">
                {isTl ? 'Paalala sa Simulation Mode:' : 'LTO Simulation Mode:'}
              </strong>{' '}
              {isTl
                ? 'Ang mga tamang sagot at legal na paliwanag ay nakatago hanggang maisumite ang buong exam. Gamitin ang Flag button o Question Navigator Grid upang balikan ang mahihirap na tanong.'
                : 'Correct answers and Philippine traffic law rationales are withheld until final submission. Use Flag or the Navigator Grid below to revisit uncertain items before submitting.'}
            </p>
          </div>
        )}
      </div>

      {/* Sticky Bottom Controls & Question Navigator Strip */}
      <footer className="fixed bottom-0 left-0 w-full z-40 bg-surface-container-lowest border-t border-surface-container-high shadow-[0_-4px_16px_rgba(0,32,70,0.08)] py-3 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Left: Previous + Navigator Grid Trigger */}
          <div className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-2">
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              disabled={currentIndex === 0}
              className="px-3.5 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high disabled:opacity-40 text-primary font-display font-bold text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isTl ? 'Nakaraan' : 'Previous'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowGridModal(true)}
              className="px-3.5 py-2 rounded-lg bg-surface-container-low hover:bg-surface-container border border-surface-container-high text-primary text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Grid2x2 className="w-4 h-4" />
              <span className="font-mono tabular-nums">
                {answeredCount}/{questions.length}
              </span>
              {flaggedIds.length > 0 && (
                <span className="text-secondary font-mono tabular-nums">
                  · {flaggedIds.length} Flag
                </span>
              )}
            </button>
          </div>

          {/* Center: Compact Quick Number Strip (desktop) */}
          <div className="hidden md:flex items-center gap-1 overflow-x-auto max-w-xs lg:max-w-sm py-0.5">
            {questions.slice(0, 14).map((q, idx) => {
              const isCurr = idx === currentIndex;
              const isAns = Boolean(answers[q.id]);
              const isFlg = flaggedIds.includes(q.id);

              let dotClass = 'bg-surface-container text-on-surface-variant';
              if (isFlg) {
                dotClass = 'bg-secondary-container text-on-secondary-fixed font-bold';
              } else if (isAns) {
                dotClass = 'bg-primary text-on-primary font-bold';
              }
              if (isCurr) {
                dotClass += ' ring-2 ring-primary ring-offset-1';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  title={`Question ${idx + 1}${isFlg ? ' (Flagged)' : isAns ? ' (Answered)' : ''}`}
                  className={`w-6 h-6 rounded-full text-[10px] font-mono tabular-nums flex items-center justify-center shrink-0 transition-transform hover:scale-105 cursor-pointer ${dotClass}`}
                >
                  {idx + 1}
                </button>
              );
            })}
            {questions.length > 14 && (
              <button
                type="button"
                onClick={() => setShowGridModal(true)}
                className="px-2 h-6 rounded-full bg-surface-container text-[10px] font-bold text-primary hover:bg-surface-container-high cursor-pointer whitespace-nowrap"
              >
                +{questions.length - 14}
              </button>
            )}
          </div>

          {/* Right: Submit Early / Next Question / Finish */}
          <div className="w-full sm:w-auto flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              className="px-3 py-2 rounded-lg text-xs font-semibold text-on-surface-variant hover:text-error hover:bg-error-container/25 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isTl ? 'Isumite Na' : 'Submit Exam'}
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                className="flex-1 sm:flex-none px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-display font-bold text-sm inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{isTl ? 'Susunod' : 'Next Question'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowSubmitModal(true)}
                className="flex-1 sm:flex-none px-5 py-2.5 rounded-lg bg-secondary-container hover:opacity-90 text-on-secondary-fixed font-display font-bold text-sm inline-flex items-center justify-center gap-1.5 transition-opacity cursor-pointer whitespace-nowrap"
              >
                <span>{isTl ? 'Tapusin at Markahan' : 'Finish & Grade'}</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* Full Question Navigator Grid Modal */}
      {showGridModal && (
        <div
          className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Question Navigator Grid"
        >
          <div className="bg-surface-container-lowest rounded-2xl border border-surface-container-high shadow-xl w-full max-w-xl max-h-[85vh] flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-surface-container flex items-center justify-between">
              <div>
                <h2 className="font-display font-bold text-base text-primary">
                  {isTl ? 'Question Navigator Grid' : 'Question Navigator Grid'}
                </h2>
                <p className="text-xs text-on-surface-variant font-mono tabular-nums mt-0.5">
                  {answeredCount} Answered · {flaggedIds.length} Flagged ·{' '}
                  {questions.length - answeredCount} Unanswered
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGridModal(false)}
                className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container cursor-pointer"
                aria-label="Close navigator"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto">
              <div className="grid grid-cols-5 sm:grid-cols-8 gap-2">
                {questions.map((q, idx) => {
                  const isCurr = idx === currentIndex;
                  const isAns = Boolean(answers[q.id]);
                  const isFlg = flaggedIds.includes(q.id);

                  let btnClass =
                    'bg-surface-container-low text-on-surface-variant border border-surface-container-high';
                  if (isFlg) {
                    btnClass =
                      'bg-secondary-container text-on-secondary-fixed font-bold border border-secondary';
                  } else if (isAns) {
                    btnClass =
                      'bg-primary text-on-primary font-bold border border-primary';
                  }
                  if (isCurr) {
                    btnClass += ' ring-2 ring-primary ring-offset-2';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setCurrentIndex(idx);
                        setShowGridModal(false);
                      }}
                      className={`h-10 rounded-lg font-mono text-xs tabular-nums flex flex-col items-center justify-center relative cursor-pointer ${btnClass}`}
                    >
                      <span>{idx + 1}</span>
                      {isFlg && (
                        <Flag className="w-2.5 h-2.5 absolute top-1 right-1" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-5 pt-4 border-t border-surface-container text-xs text-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-primary inline-block" />
                  Answered
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-secondary-container inline-block" />
                  Flagged for Review
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-surface-container-low border border-outline-variant inline-block" />
                  Unanswered
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Submit Exam Confirmation Modal */}
      {showSubmitModal && (
        <div
          className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Exam Submission"
        >
          <div className="bg-surface-container-lowest rounded-2xl border border-surface-container-high shadow-xl w-full max-w-md p-6 space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary-container/30 text-secondary flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display font-bold text-lg text-primary">
                  {isTl ? 'Isumite ang Iyong Pagsusulit?' : 'Submit Examination for Grading?'}
                </h2>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                  {answeredCount < questions.length
                    ? isTl
                      ? `Mayroon ka pang ${questions.length - answeredCount} hindi nasasagutang tanong. Ang mga walang sagot ay mamarkahang mali.`
                      : `You still have ${questions.length - answeredCount} unanswered question(s). Blank answers will be marked incorrect.`
                    : isTl
                    ? 'Nasagutan mo na ang lahat ng tanong. Handa nang kunin ang opisyal na score breakdown.'
                    : 'All items have been answered. Ready to compute your score and subject competency report.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-surface-container-low p-3 rounded-xl text-center font-mono tabular-nums">
              <div>
                <p className="text-[10px] font-sans text-on-surface-variant">Answered</p>
                <p className="font-bold text-base text-primary">{answeredCount}</p>
              </div>
              <div>
                <p className="text-[10px] font-sans text-on-surface-variant">Flagged</p>
                <p className="font-bold text-base text-secondary">{flaggedIds.length}</p>
              </div>
              <div>
                <p className="text-[10px] font-sans text-on-surface-variant">Unanswered</p>
                <p className="font-bold text-base text-error">
                  {questions.length - answeredCount}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="px-4 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary text-sm font-semibold cursor-pointer"
              >
                {isTl ? 'Bumalik sa Exam' : 'Keep Reviewing'}
              </button>
              <button
                type="button"
                onClick={finalizeExam}
                className="px-5 py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-display font-bold text-sm cursor-pointer"
              >
                {isTl ? 'Isumite at Markahan' : 'Confirm & Grade'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Simulation Confirmation Modal */}
      {exitModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Exit Exam"
        >
          <div className="bg-surface-container-lowest rounded-2xl border border-surface-container-high shadow-xl w-full max-w-md p-6 space-y-5">
            <div>
              <h2 className="font-display font-bold text-lg text-primary">
                {isTl ? 'Lumabas sa Aktibong Exam?' : 'Exit Active Exam Session?'}
              </h2>
              <p className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                {isTl
                  ? 'Hindi mase-save ang iyong kasalukuyang progreso kung lalabas ka bago isumite ang pagsusulit.'
                  : 'Your current in-progress answers will be discarded unless you submit the session for grading first.'}
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onCloseExitModal}
                className="px-4 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary text-sm font-semibold cursor-pointer"
              >
                {isTl ? 'Magpatuloy' : 'Resume Exam'}
              </button>
              <button
                type="button"
                onClick={onConfirmExit}
                className="px-4 py-2 rounded-lg bg-error text-on-error font-display font-bold text-sm cursor-pointer"
              >
                {isTl ? 'Lumabas' : 'Exit Without Saving'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
