import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  History,
  Play,
  Trash2,
  XCircle,
} from 'lucide-react';
import type { ExamSessionResult, LanguageMode } from '../types';

interface HistoryViewProps {
  language: LanguageMode;
  history: ExamSessionResult[];
  onInspectResult: (result: ExamSessionResult) => void;
  onClearHistory: () => void;
  onStartNewExam: () => void;
}

export function HistoryView({
  language,
  history,
  onInspectResult,
  onClearHistory,
  onStartNewExam,
}: HistoryViewProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const isTl = language === 'tl';

  const summary = useMemo(() => {
    const total = history.length;
    const passed = history.filter((h) => h.passed).length;
    const best =
      total > 0 ? Math.max(...history.map((h) => h.scorePercent)) : 0;
    const avg =
      total > 0
        ? history.reduce((acc, h) => acc + h.scorePercent, 0) / total
        : 0;
    return {
      total,
      passed,
      passRate: total > 0 ? Math.round((passed / total) * 100) : 0,
      best,
      avg,
    };
  }, [history]);

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('en-PH', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}m ${String(rem).padStart(2, '0')}s`;
  };

  return (
    <div className="flex flex-col w-full pb-20">
      <section className="w-full bg-surface-container-low border-b border-surface-container-high pt-7 pb-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-secondary">
              {isTl ? 'Talaan ng mga Pagsusulit' : 'Performance Log'}
            </p>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-primary tracking-tight">
              {isTl ? 'Kasaysayan ng Mock Exams' : 'Examination History'}
            </h1>
            <p className="text-sm text-on-surface-variant">
              {isTl
                ? 'Buksan ang alinmang nakaraang sesyon upang makita ang buong score breakdown at mga maling tanong.'
                : 'Select any completed session to reopen its full domain breakdown, answer key, and printable certificate.'}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {history.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="px-3.5 py-2 rounded-lg bg-surface-container-lowest border border-surface-container-high hover:border-error/40 hover:text-error text-on-surface-variant text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isTl ? 'Burahin Lahat' : 'Clear History'}</span>
              </button>
            )}
            {confirmClear && (
              <div className="inline-flex items-center gap-2 bg-error-container/40 border border-error/30 px-3 py-1.5 rounded-lg">
                <span className="text-xs font-bold text-error">
                  {isTl ? 'Sigurado ka?' : 'Clear all logs?'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClearHistory();
                    setConfirmClear(false);
                  }}
                  className="px-2.5 py-1 rounded bg-error text-on-error text-xs font-bold cursor-pointer"
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-2 py-1 rounded bg-surface-container-lowest text-primary text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={onStartNewExam}
              className="px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-display font-bold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4" />
              <span>{isTl ? 'Bagong Exam' : 'New Mock Exam'}</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-7 space-y-6">
        {/* Aggregate Stats Ribbon */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-surface-container-lowest border border-surface-container-high rounded-xl p-4">
            <p className="text-xs font-semibold text-on-surface-variant">
              {isTl ? 'Kabuuang Sesyon' : 'Total Sessions'}
            </p>
            <p className="font-display font-extrabold text-2xl text-primary font-mono tabular-nums mt-1">
              {summary.total}
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-surface-container-high rounded-xl p-4">
            <p className="text-xs font-semibold text-on-surface-variant">
              {isTl ? 'Pass Rate' : 'Pass Rate'}
            </p>
            <p className="font-display font-extrabold text-2xl text-tertiary font-mono tabular-nums mt-1">
              {summary.passRate}%{' '}
              <span className="text-xs font-normal text-on-surface-variant">
                ({summary.passed}/{summary.total})
              </span>
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-surface-container-high rounded-xl p-4">
            <p className="text-xs font-semibold text-on-surface-variant">
              {isTl ? 'Karaniwang Marka' : 'Average Score'}
            </p>
            <p className="font-display font-extrabold text-2xl text-primary font-mono tabular-nums mt-1">
              {summary.avg.toFixed(1)}%
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-surface-container-high rounded-xl p-4">
            <p className="text-xs font-semibold text-on-surface-variant">
              {isTl ? 'Pinakamataas na Marka' : 'Personal Best'}
            </p>
            <p className="font-display font-extrabold text-2xl text-secondary font-mono tabular-nums mt-1">
              {summary.best.toFixed(1)}%
            </p>
          </div>
        </div>

        {/* Session List */}
        {history.length === 0 ? (
          <div className="bg-surface-container-lowest border border-surface-container-high rounded-2xl p-10 text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-surface-container text-primary flex items-center justify-center mx-auto">
              <History className="w-6 h-6" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h2 className="font-display font-bold text-lg text-primary">
                {isTl ? 'Wala pang natapos na pagsusulit' : 'No completed exam sessions yet'}
              </h2>
              <p className="text-xs text-on-surface-variant">
                {isTl
                  ? 'Kumpletuhin ang iyong unang TDC, Non-Prof, Prof, Add DL Code, o CDE mock exam upang masubaybayan ang iyong progreso.'
                  : 'Complete your first TDC, Non-Pro, Pro, Add DL Code, or CDE Renewal session to log analytics here.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onStartNewExam}
              className="px-5 py-2.5 rounded-lg bg-primary text-on-primary font-display font-bold text-sm cursor-pointer"
            >
              {isTl ? 'Magsimula Ngayon' : 'Launch Your First Exam'}
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((session) => (
              <button
                key={session.id}
                type="button"
                onClick={() => onInspectResult(session)}
                className="w-full text-left bg-surface-container-lowest border border-surface-container-high hover:border-primary/40 rounded-xl p-4 sm:p-5 shadow-xs hover:shadow-sm transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                      session.passed
                        ? 'bg-tertiary-fixed/30 text-tertiary'
                        : 'bg-error-container text-error'
                    }`}
                  >
                    {session.passed ? (
                      <Award className="w-5 h-5" />
                    ) : (
                      <XCircle className="w-5 h-5" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display font-bold text-base text-primary truncate">
                        {session.title}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-bold ${
                          session.passed ? 'text-tertiary' : 'text-error'
                        }`}
                      >
                        {session.passed ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5" />
                        )}
                        <span>{session.passed ? 'PASSED' : 'FAILED'}</span>
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant font-mono tabular-nums mt-1 flex flex-wrap items-center gap-2">
                      <span>{session.referenceCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {session.mode === 'simulation'
                          ? 'LTO Simulation'
                          : 'Study Mode'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDuration(session.durationSeconds)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{formatDate(session.timestamp)}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-5 shrink-0 pl-13 md:pl-0">
                  <div className="text-left md:text-right font-mono tabular-nums">
                    <p className="font-display font-extrabold text-lg text-primary leading-none">
                      {session.correctCount}/{session.totalItems}
                    </p>
                    <p
                      className={`text-xs font-bold mt-0.5 ${
                        session.passed ? 'text-tertiary' : 'text-error'
                      }`}
                    >
                      {session.scorePercent.toFixed(1)}%
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                    <span>{isTl ? 'Suriin' : 'Review'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
