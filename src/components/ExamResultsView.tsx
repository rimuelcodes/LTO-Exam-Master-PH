import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  Clock,
  Download,
  Flag,
  Lightbulb,
  Printer,
  RotateCcw,
  Scale,
  XCircle,
} from 'lucide-react';
import type {
  ExamSessionResult,
  LanguageMode,
  Question,
  TopicDomain,
} from '../types';
import { DOMAIN_LABELS } from '../data/examCatalog';
import { getQuestionById } from '../data/questions';
import { LtoEmblemSvg, RoadSignVisual } from './RoadSignSvg';

interface ExamResultsViewProps {
  result: ExamSessionResult;
  language: LanguageMode;
  learnerName?: string;
  bookmarkedIds: string[];
  onToggleBookmark: (questionId: string) => void;
  onRetake: (result: ExamSessionResult) => void;
  onPracticeMissed: (missedIds: string[], title: string) => void;
  onBackDashboard: () => void;
  onViewHistory: () => void;
}

export function ExamResultsView({
  result,
  language,
  learnerName = '',
  bookmarkedIds,
  onToggleBookmark,
  onRetake,
  onPracticeMissed,
  onBackDashboard,
  onViewHistory,
}: ExamResultsViewProps) {
  const isTl = language === 'tl';
  const isDual = language === 'dual';

  const sessionItems = useMemo(() => {
    const uniqueIds = Array.from(new Set(result.questionIds));
    return uniqueIds
      .map((id, index) => {
        const question = getQuestionById(id);
        if (!question) return null;
        const userAnswer = result.answers[id];
        const isCorrect = userAnswer === question.correctOptionId;
        const isFlagged = result.flaggedIds.includes(id);
        return {
          index: index + 1,
          question,
          userAnswer,
          isCorrect,
          isFlagged,
        };
      })
      .filter(
        (
          item
        ): item is {
          index: number;
          question: Question;
          userAnswer: 'A' | 'B' | 'C' | undefined;
          isCorrect: boolean;
          isFlagged: boolean;
        } => Boolean(item)
      );
  }, [result]);

  const missedItems = useMemo(
    () => sessionItems.filter((item) => !item.isCorrect),
    [sessionItems]
  );

  const [reviewScope, setReviewScope] = useState<'missed' | 'all' | 'flagged'>(
    missedItems.length > 0 ? 'missed' : 'all'
  );
  const [domainFilter, setDomainFilter] = useState<TopicDomain | 'all'>('all');

  const domainBreakdown = useMemo(() => {
    const domains: TopicDomain[] = [
      'signs',
      'right-of-way',
      'laws-fines',
      'vehicle-safety',
    ];
    return domains
      .map((domain) => {
        const items = sessionItems.filter((i) => i.question.domain === domain);
        const correct = items.filter((i) => i.isCorrect).length;
        const total = items.length;
        const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
        return { domain, correct, total, percent };
      })
      .filter((d) => d.total > 0);
  }, [sessionItems]);

  const filteredReviewItems = useMemo(() => {
    return sessionItems.filter((item) => {
      if (reviewScope === 'missed' && item.isCorrect) return false;
      if (reviewScope === 'flagged' && !item.isFlagged) return false;
      if (domainFilter !== 'all' && item.question.domain !== domainFilter) {
        return false;
      }
      return true;
    });
  }, [sessionItems, reviewScope, domainFilter]);

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}m ${String(rem).padStart(2, '0')}s`;
  };

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('en-PH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  const avgSecondsPerItem =
    result.totalItems > 0
      ? Math.max(1, Math.round(result.durationSeconds / result.totalItems))
      : 0;

  const deltaFromPass =
    Math.round((result.scorePercent - result.passingPercentage) * 10) / 10;

  const handleDownloadSummary = () => {
    const lines: string[] = [
      '====================================================================',
      'LTO EXAM MASTER PH - OFFICIAL PRACTICE SESSION SUMMARY',
      '====================================================================',
      `Reference Code : ${result.referenceCode}`,
      `Exam Module    : ${result.title}`,
      `Mode           : ${result.mode === 'simulation' ? 'LTO Simulation Mode' : 'Study Mode'}`,
      `Date Completed : ${formatDate(result.timestamp)}`,
      `Status         : ${result.passed ? 'PASSED (PASADO)' : 'FAILED (NEEDS REVIEW)'}`,
      `Score          : ${result.correctCount} / ${result.totalItems} (${result.scorePercent.toFixed(1)}%)`,
      `Passing Mark   : ${result.passingPercentage}%`,
      `Duration       : ${formatDuration(result.durationSeconds)}`,
      '',
      '--- SUBJECT COMPETENCY BREAKDOWN ---',
      ...domainBreakdown.map(
        (d) =>
          `${DOMAIN_LABELS[d.domain].title.en}: ${d.correct}/${d.total} (${d.percent}%)`
      ),
      '',
      missedItems.length > 0
        ? `--- MISSED QUESTIONS & LEGAL CITATIONS (${missedItems.length}) ---`
        : '--- PERFECT SCORE: ZERO MISSED QUESTIONS ---',
    ];

    missedItems.forEach((item) => {
      const userOpt = item.question.options.find((o) => o.id === item.userAnswer);
      const correctOpt = item.question.options.find(
        (o) => o.id === item.question.correctOptionId
      );
      lines.push('');
      lines.push(`Q#${item.index}: ${item.question.prompt.en}`);
      lines.push(
        `  Your Answer   : ${userOpt ? `${userOpt.id}. ${userOpt.en}` : 'Unanswered'}`
      );
      lines.push(
        `  Correct Answer: ${correctOpt ? `${correctOpt.id}. ${correctOpt.en}` : item.question.correctOptionId}`
      );
      lines.push(`  Law Citation  : ${item.question.lawCitation}`);
      lines.push(`  Explanation   : ${item.question.explanation.en}`);
    });

    const blob = new Blob([lines.join('\n')], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${result.referenceCode}-summary.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dashOffset =
    circumference * (1 - Math.min(100, Math.max(0, result.scorePercent)) / 100);

  const examineeDisplayName = learnerName.trim() || 'LTO Driver Applicant';
  const printableReviewItems =
    missedItems.length > 0 ? missedItems : sessionItems.slice(0, 12);

  return (
    <div className="flex flex-col w-full pb-20 print:pb-0">
      {/* =====================================================================
          STYLIZED PRINTABLE PDF DOCUMENT TEMPLATE (Native window.print())
          ===================================================================== */}
      <article className="hidden print:block w-full max-w-[210mm] mx-auto text-on-surface bg-white">
        {/* Institutional Navy & Gold Header */}
        <div className="bg-primary text-on-primary rounded-xl px-6 py-5 border-b-4 border-secondary-container">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <LtoEmblemSvg className="w-12 h-12 shrink-0" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-secondary-container">
                  LTO Exam Master PH · Filipino Driver’s Manual &amp; LTMS Reviewer
                </p>
                <h1 className="font-display font-extrabold text-xl tracking-tight text-white mt-0.5">
                  Official Practice Examination Result Summary
                </h1>
              </div>
            </div>
            <div className="text-right font-mono text-[11px] leading-snug shrink-0">
              <p className="font-bold text-secondary-container">{result.referenceCode}</p>
              <p className="text-white/85">{formatDate(result.timestamp)}</p>
            </div>
          </div>
        </div>

        {/* Examinee & Session Metadata Strip */}
        <div className="grid grid-cols-3 gap-4 mt-4 p-4 rounded-xl bg-surface-container-low border border-surface-container-high text-xs">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
              Examinee Name
            </p>
            <p className="font-display font-bold text-sm text-primary mt-0.5">
              {examineeDisplayName}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
              Examination Module
            </p>
            <p className="font-display font-bold text-sm text-primary mt-0.5">
              {result.title}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
              Testing Environment
            </p>
            <p className="font-semibold text-sm text-primary mt-0.5">
              {result.mode === 'simulation' ? 'LTO Simulation Mode' : 'Study Mode (Untimed)'}
            </p>
          </div>
        </div>

        {/* Verdict & Score Summary Card */}
        <div className="mt-4 rounded-xl border-2 border-primary/20 overflow-hidden print-avoid-break">
          <div
            className={`px-5 py-3.5 flex items-center justify-between ${
              result.passed
                ? 'bg-tertiary-fixed/40 text-tertiary'
                : 'bg-error-container text-on-error-container'
            }`}
          >
            <div className="flex items-center gap-2 font-display font-extrabold text-base tracking-wide">
              {result.passed ? (
                <CheckCircle2 className="w-5 h-5" />
              ) : (
                <XCircle className="w-5 h-5" />
              )}
              <span>
                {result.passed
                  ? 'RESULT: PASSED (PASADO SA PAMANTAYAN)'
                  : 'RESULT: FAILED (NEEDS FURTHER REVIEW)'}
              </span>
            </div>
            <span className="font-mono font-extrabold text-base tabular-nums">
              {result.scorePercent.toFixed(1)}% ({result.correctCount}/{result.totalItems})
            </span>
          </div>

          <div className="grid grid-cols-4 divide-x divide-surface-container-high bg-white text-center py-3.5">
            <div>
              <p className="text-[10px] uppercase font-bold text-on-surface-variant">
                Passing Mark
              </p>
              <p className="font-mono font-bold text-sm text-primary tabular-nums mt-0.5">
                {result.passingPercentage}%
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-on-surface-variant">
                Correct Answers
              </p>
              <p className="font-mono font-bold text-sm text-tertiary tabular-nums mt-0.5">
                {result.correctCount} / {result.totalItems}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-on-surface-variant">
                Missed Items
              </p>
              <p className="font-mono font-bold text-sm text-error tabular-nums mt-0.5">
                {result.missedCount}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-on-surface-variant">
                Duration &amp; Pace
              </p>
              <p className="font-mono font-bold text-sm text-primary tabular-nums mt-0.5">
                {formatDuration(result.durationSeconds)} ({avgSecondsPerItem}s/q)
              </p>
            </div>
          </div>
        </div>

        {/* Subject Domain Competency Table */}
        <div className="mt-5 print-avoid-break">
          <h2 className="font-display font-bold text-sm uppercase tracking-wider text-primary mb-2">
            Subject Competency Breakdown
          </h2>
          <table className="w-full text-left text-xs border-collapse border border-surface-container-high rounded-lg overflow-hidden">
            <thead className="bg-surface-container-low text-primary font-display">
              <tr>
                <th className="py-2 px-3 font-bold border-b border-surface-container-high">
                  Knowledge Domain
                </th>
                <th className="py-2 px-3 font-bold border-b border-surface-container-high text-center">
                  Score
                </th>
                <th className="py-2 px-3 font-bold border-b border-surface-container-high text-center">
                  Accuracy
                </th>
                <th className="py-2 px-3 font-bold border-b border-surface-container-high w-36">
                  Proficiency Bar
                </th>
                <th className="py-2 px-3 font-bold border-b border-surface-container-high text-right">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container">
              {domainBreakdown.map((item) => {
                const meta = DOMAIN_LABELS[item.domain];
                const meets = item.percent >= 75;
                return (
                  <tr key={item.domain}>
                    <td className="py-2 px-3 font-semibold text-primary">
                      {meta.title.en}
                    </td>
                    <td className="py-2 px-3 font-mono text-center tabular-nums">
                      {item.correct}/{item.total}
                    </td>
                    <td className="py-2 px-3 font-mono font-bold text-center tabular-nums">
                      {item.percent}%
                    </td>
                    <td className="py-2 px-3">
                      <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            meets ? 'bg-tertiary' : 'bg-error'
                          }`}
                          style={{ width: `${item.percent}%` }}
                        />
                      </div>
                    </td>
                    <td
                      className={`py-2 px-3 text-right font-bold ${
                        meets ? 'text-tertiary' : 'text-error'
                      }`}
                    >
                      {meets ? 'Meets Standard' : 'Needs Review'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Itemized Missed Questions & Legal Citations Section */}
        <div className="mt-5 space-y-2.5">
          <div className="flex items-center justify-between border-b border-primary/20 pb-1.5">
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-primary">
              {missedItems.length > 0
                ? `Missed Questions & Philippine Legal Citations (${missedItems.length})`
                : `Verified Answer Key Digest (Perfect Score — ${result.correctCount}/${result.totalItems})`}
            </h2>
            <span className="text-[10px] font-mono text-on-surface-variant">
              RA 4136 · RA 10930 · RA 10913 · RA 10586
            </span>
          </div>

          {printableReviewItems.map((item) => {
            const { question, userAnswer, isCorrect } = item;
            const userOpt = question.options.find((o) => o.id === userAnswer);
            const correctOpt = question.options.find(
              (o) => o.id === question.correctOptionId
            );
            return (
              <div
                key={question.id}
                className="p-3.5 rounded-lg border border-surface-container-high bg-white space-y-2 print-avoid-break"
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-mono font-bold text-primary">
                    Q#{item.index}
                    {question.codeLabel ? ` · ${question.codeLabel}` : ''}
                  </span>
                  <span className="font-semibold text-secondary">
                    {question.lawCitation}
                  </span>
                </div>
                <p className="font-display font-bold text-xs text-primary leading-snug">
                  {question.prompt.en}
                </p>
                {isCorrect ? (
                  <div className="p-2 rounded border bg-tertiary-fixed/25 border-tertiary/30 text-[11px]">
                    <span className="font-bold text-tertiary block">
                      Your Answer (Correct):
                    </span>
                    <span>
                      {correctOpt
                        ? `${correctOpt.id}. ${correctOpt.en}`
                        : question.correctOptionId}
                    </span>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2 rounded border bg-error-container/35 border-error/30">
                      <span className="font-bold text-error block">
                        Your Answer:
                      </span>
                      <span>
                        {userOpt ? `${userOpt.id}. ${userOpt.en}` : 'Unanswered'}
                      </span>
                    </div>
                    <div className="p-2 rounded border bg-tertiary-fixed/25 border-tertiary/30">
                      <span className="font-bold text-tertiary block">
                        Correct Answer:
                      </span>
                      <span>
                        {correctOpt
                          ? `${correctOpt.id}. ${correctOpt.en}`
                          : question.correctOptionId}
                      </span>
                    </div>
                  </div>
                )}
                <p className="text-[11px] text-on-surface-variant leading-relaxed">
                  <strong className="text-primary">LTO Instructor Rationale:</strong>{' '}
                  {question.explanation.en}
                </p>
              </div>
            );
          })}
        </div>

        {/* Printable Document Footer Verification */}
        <div className="mt-6 pt-3 border-t border-surface-container-high flex items-center justify-between text-[10px] text-on-surface-variant print-avoid-break">
          <div>
            <p className="font-bold text-primary">LTO Exam Master PH · Self-Assessment Record</p>
            <p>
              Generated locally from browser storage for theoretical exam preparation. Not an official LTO government certificate.
            </p>
          </div>
          <div className="text-right font-mono">
            <p>Ref: {result.referenceCode}</p>
            <p>Score: {result.scorePercent.toFixed(1)}%</p>
          </div>
        </div>
      </article>

      {/* =====================================================================
          INTERACTIVE SCREEN VIEW (Hidden during window.print() PDF export)
          ===================================================================== */}
      <div className="print:hidden flex flex-col w-full">
        {/* Top Breadcrumb Bar */}
        <section className="w-full bg-surface-container-lowest border-b border-surface-container-high no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant">
            <button
              type="button"
              onClick={onBackDashboard}
              className="inline-flex items-center gap-1.5 text-primary hover:text-primary-container transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isTl ? 'Dashboard' : 'Dashboard'}</span>
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={onViewHistory}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              {isTl ? 'Kasaysayan' : 'Exam History'}
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-primary">
              {isTl ? 'Resulta ng Pagsusulit' : 'Session Results'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono tabular-nums text-on-surface-variant">
            <span className="font-semibold text-primary">{result.referenceCode}</span>
            <span aria-hidden="true">·</span>
            <span>{formatDate(result.timestamp)}</span>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-7 space-y-7">
        {/* Hero Result Banner */}
        <section className="bg-surface-container-lowest rounded-2xl border border-surface-container-high shadow-sm overflow-hidden">
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left: Pass/Fail Verdict & Actions */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold">
                {result.passed ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-tertiary-fixed/40 text-tertiary">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {isTl ? 'PASADO SA PAMANTAYAN NG LTO' : 'PASSED · PASADO'}
                    </span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-error-container text-on-error-container">
                    <XCircle className="w-4 h-4" />
                    <span>
                      {isTl ? 'HINDI NAKAPASA · KAILANGAN NG REVIEW' : 'FAILED · NEEDS REVIEW'}
                    </span>
                  </span>
                )}
                <span className="text-xs font-mono text-on-surface-variant">
                  {result.mode === 'simulation' ? 'LTO Simulation Mode' : 'Study Mode'}
                </span>
              </div>

              <div className="space-y-1.5">
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-primary tracking-tight">
                  {result.title}
                </h1>
                <p className="text-sm text-on-surface-variant leading-relaxed max-w-2xl">
                  {result.passed
                    ? isTl
                      ? `Binabati kita! Naabot mo ang passing benchmark na ${result.passingPercentage}% (${deltaFromPass >= 0 ? `+${deltaFromPass}%` : `${deltaFromPass}%`} laban sa limitasyon). Handa ka na para sa LTMS computer exam.`
                      : `Congratulations! You met the official ${result.passingPercentage}% LTMS passing requirement (${deltaFromPass >= 0 ? `+${deltaFromPass}%` : `${deltaFromPass}%`} above threshold). Review any missed citations below to lock in mastery.`
                    : isTl
                    ? `Kailangan ng hindi bababa sa ${result.passingPercentage}% upang makapasa sa opisyal na LTMS kiosk (${deltaFromPass}% kulang). Gamitin ang paliwanag sa ibaba at subukan ang Missed Questions Drill.`
                    : `The official LTMS kiosk requires at least ${result.passingPercentage}% to pass (${Math.abs(deltaFromPass)}% short). Study the legal rationales below and run the targeted Missed Questions Drill.`}
                </p>
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2 no-print">
                <button
                  type="button"
                  onClick={() => onRetake(result)}
                  className="px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-display font-bold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{isTl ? 'Ulitin ang Exam' : 'Retake Simulation'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2.5 rounded-lg bg-secondary-container hover:opacity-90 text-on-secondary-fixed font-display font-bold text-sm inline-flex items-center gap-2 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-4 h-4" />
                  <span>{isTl ? 'I-export bilang PDF' : 'Export Printable PDF'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadSummary}
                  className="px-4 py-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>{isTl ? 'I-download (.TXT)' : 'Download .TXT'}</span>
                </button>
              </div>
            </div>

            {/* Right: Circular Score Ring */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center bg-surface-container-low rounded-xl p-5">
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 124 124" aria-hidden="true">
                  <circle
                    cx="62"
                    cy="62"
                    r={radius}
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="10"
                    className="text-surface-container-highest"
                  />
                  <circle
                    cx="62"
                    cy="62"
                    r={radius}
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    strokeLinecap="round"
                    className={result.passed ? 'text-tertiary' : 'text-error'}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-display font-extrabold text-3xl text-primary font-mono tabular-nums leading-none">
                    {result.correctCount}/{result.totalItems}
                  </span>
                  <span
                    className={`font-mono font-bold text-sm tabular-nums mt-1 ${
                      result.passed ? 'text-tertiary' : 'text-error'
                    }`}
                  >
                    {result.scorePercent.toFixed(1)}%
                  </span>
                </div>
              </div>
              <p className="text-xs font-semibold text-on-surface-variant mt-3 text-center font-mono tabular-nums">
                {isTl ? 'Kinakailangan:' : 'Passing Threshold:'} {result.passingPercentage}%
              </p>
            </div>
          </div>

          {/* Quick Metrics Ribbon */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-surface-container-high bg-surface-container-low/60 divide-y sm:divide-y-0 sm:divide-x divide-surface-container-high">
            <div className="p-4 text-center sm:text-left">
              <p className="text-xs text-on-surface-variant font-medium">
                {isTl ? 'Kabuuang Tanong' : 'Total Items'}
              </p>
              <p className="font-display font-bold text-lg text-primary font-mono tabular-nums mt-0.5">
                {result.totalItems}
              </p>
            </div>
            <div className="p-4 text-center sm:text-left">
              <p className="text-xs text-on-surface-variant font-medium">
                {isTl ? 'Tamang Sagot' : 'Correct Answers'}
              </p>
              <p className="font-display font-bold text-lg text-tertiary font-mono tabular-nums mt-0.5">
                {result.correctCount}
              </p>
            </div>
            <div className="p-4 text-center sm:text-left">
              <p className="text-xs text-on-surface-variant font-medium">
                {isTl ? 'Maling / Walang Sagot' : 'Missed Questions'}
              </p>
              <p className="font-display font-bold text-lg text-error font-mono tabular-nums mt-0.5">
                {result.missedCount}
              </p>
            </div>
            <div className="p-4 text-center sm:text-left">
              <p className="text-xs text-on-surface-variant font-medium inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-secondary" />
                <span>{isTl ? 'Oras / Bilis' : 'Duration / Pace'}</span>
              </p>
              <p className="font-display font-bold text-lg text-primary font-mono tabular-nums mt-0.5">
                {formatDuration(result.durationSeconds)}{' '}
                <span className="text-xs font-normal text-on-surface-variant">
                  ({avgSecondsPerItem}s/q)
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* Subject Domain Competency Breakdown */}
        <section className="bg-surface-container-lowest rounded-xl border border-surface-container-high p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-display font-bold text-lg text-primary">
                {isTl
                  ? 'Pagsusuri ng Kakayahan Bawat Paksa'
                  : 'Competency Breakdown by Subject Domain'}
              </h2>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {isTl
                  ? 'Marka bawat kategorya ng Filipino Driver’s Manual sa pagsusulit na ito.'
                  : 'Performance across official Filipino Driver’s Manual knowledge domains.'}
              </p>
            </div>
            <span className="text-xs font-semibold text-secondary">
              {isTl ? 'Target: 80%+ Bawat Paksa' : 'Target Benchmark: 80%+'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {domainBreakdown.map((item) => {
              const meta = DOMAIN_LABELS[item.domain];
              const isStrong = item.percent >= 80;
              const isBorderline = item.percent >= 65 && item.percent < 80;

              return (
                <div
                  key={item.domain}
                  className="bg-surface-container-low rounded-xl p-4 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-sm text-primary">
                        {isTl ? meta.title.tl : meta.title.en}
                      </h3>
                      <p className="text-xs text-on-surface-variant">
                        {isTl ? meta.subtitle.tl : meta.subtitle.en}
                      </p>
                    </div>
                    <div className="text-right font-mono tabular-nums shrink-0">
                      <p className="font-bold text-sm text-primary">
                        {item.correct}/{item.total}
                      </p>
                      <p
                        className={`text-xs font-bold ${
                          isStrong
                            ? 'text-tertiary'
                            : isBorderline
                            ? 'text-secondary'
                            : 'text-error'
                        }`}
                      >
                        {item.percent}%
                      </p>
                    </div>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isStrong
                          ? 'bg-tertiary'
                          : isBorderline
                          ? 'bg-secondary-container'
                          : 'bg-error'
                      }`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Detailed Question & Legal Rationale Review */}
        <section className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-display font-bold text-xl text-primary">
                {isTl
                  ? 'Balikan ang mga Tanong at Batas-Trapiko'
                  : 'Itemized Answer Key & Legal Citations'}
              </h2>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {isTl
                  ? 'Suriin ang iyong sagot laban sa opisyal na paliwanag ng LTO instructor.'
                  : 'Compare your selected answers against official Philippine traffic law citations.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 no-print">
              <div
                role="tablist"
                aria-label="Filter reviewed answers"
                className="inline-flex bg-surface-container p-1 rounded-lg"
              >
                {(
                  [
                    {
                      id: 'missed',
                      label: isTl
                        ? `Mali (${missedItems.length})`
                        : `Missed (${missedItems.length})`,
                    },
                    {
                      id: 'all',
                      label: isTl
                        ? `Lahat (${sessionItems.length})`
                        : `All (${sessionItems.length})`,
                    },
                    {
                      id: 'flagged',
                      label: isTl
                        ? `Flagged (${result.flaggedIds.length})`
                        : `Flagged (${result.flaggedIds.length})`,
                    },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={reviewScope === tab.id}
                    onClick={() => setReviewScope(tab.id)}
                    className={`px-3 py-1 rounded-md text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      reviewScope === tab.id
                        ? 'bg-primary text-on-primary shadow-xs'
                        : 'text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <select
                aria-label="Filter by subject domain"
                value={domainFilter}
                onChange={(e) =>
                  setDomainFilter(e.target.value as TopicDomain | 'all')
                }
                className="px-3 py-1.5 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs font-semibold text-primary cursor-pointer"
              >
                <option value="all">
                  {isTl ? 'Lahat ng Paksa' : 'All Subject Domains'}
                </option>
                {(Object.keys(DOMAIN_LABELS) as TopicDomain[]).map((d) => (
                  <option key={d} value={d}>
                    {isTl ? DOMAIN_LABELS[d].title.tl : DOMAIN_LABELS[d].title.en}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredReviewItems.length === 0 ? (
            <div className="bg-surface-container-lowest border border-surface-container-high rounded-xl p-8 text-center space-y-2">
              <Award className="w-8 h-8 text-tertiary mx-auto" />
              <p className="font-display font-bold text-base text-primary">
                {reviewScope === 'missed'
                  ? isTl
                    ? 'Walang maling tanong sa filter na ito!'
                    : 'Zero missed questions in this view!'
                  : isTl
                  ? 'Walang nahanap na tanong sa napiling filter.'
                  : 'No questions match the current filter.'}
              </p>
              <p className="text-xs text-on-surface-variant">
                {isTl
                  ? 'Lumipat sa "Lahat" upang makita ang buong answer key.'
                  : 'Switch to "All" to inspect every item from this session.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReviewItems.map((item) => {
                const { question, userAnswer, isCorrect, isFlagged } = item;
                const userOpt = question.options.find((o) => o.id === userAnswer);
                const correctOpt = question.options.find(
                  (o) => o.id === question.correctOptionId
                );
                const isBookmarked = bookmarkedIds.includes(question.id);

                return (
                  <article
                    key={question.id}
                    className="bg-surface-container-lowest border border-surface-container-high rounded-xl p-5 sm:p-6 space-y-4 shadow-xs"
                  >
                    {/* Card Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-surface-container">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs">
                        <span className="font-mono font-bold text-primary tabular-nums">
                          #{item.index}
                        </span>
                        {question.codeLabel && (
                          <span className="px-1.5 py-0.5 rounded bg-primary text-on-primary font-mono text-[10px] font-bold">
                            {question.codeLabel}
                          </span>
                        )}
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1 font-bold text-tertiary">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{isTl ? 'Tama' : 'Correct'}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-bold text-error">
                            <XCircle className="w-3.5 h-3.5" />
                            <span>
                              {userAnswer
                                ? isTl
                                  ? 'Mali'
                                  : 'Incorrect'
                                : isTl
                                ? 'Walang Sagot'
                                : 'Unanswered'}
                            </span>
                          </span>
                        )}
                        {isFlagged && (
                          <span className="inline-flex items-center gap-1 font-bold text-secondary">
                            <Flag className="w-3.5 h-3.5" />
                            <span>Flagged</span>
                          </span>
                        )}
                        <span className="text-on-surface-variant">
                          · {question.lawCitation}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleBookmark(question.id)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer no-print ${
                          isBookmarked
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container hover:bg-surface-container-high text-primary'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                        <span>
                          {isBookmarked
                            ? isTl
                              ? 'Naka-save'
                              : 'Saved'
                            : isTl
                            ? 'I-bookmark'
                            : 'Bookmark'}
                        </span>
                      </button>
                    </div>

                    {/* Prompt + Optional SVG Visual */}
                    <div className="flex flex-col sm:flex-row items-start gap-5">
                      {question.visualId && (
                        <div className="w-full sm:w-32 shrink-0 p-3 rounded-xl bg-surface-container-low flex flex-col items-center justify-center text-center gap-1.5">
                          <RoadSignVisual
                            visualId={question.visualId}
                            className="w-24 h-24"
                          />
                          {question.dpwhCode && (
                            <span className="font-mono text-[10px] font-bold text-on-surface-variant">
                              {question.dpwhCode}
                            </span>
                          )}
                        </div>
                      )}

                      <div className="flex-1 min-w-0 space-y-3">
                        <div className="space-y-1">
                          <h3 className="font-display font-bold text-base text-primary leading-snug">
                            {isTl ? question.prompt.tl : question.prompt.en}
                          </h3>
                          {isDual && (
                            <p className="text-xs text-on-surface-variant italic">
                              “{question.prompt.tl}”
                            </p>
                          )}
                        </div>

                        {/* Answer Display — single box when correct, comparison grid when missed */}
                        {isCorrect ? (
                          <div className="p-3.5 rounded-lg border bg-tertiary-fixed/20 border-tertiary/30">
                            <p className="text-[11px] font-bold text-tertiary mb-1 inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>
                                {isTl
                                  ? 'Iyong Sagot (Tama)'
                                  : 'Your Answer (Correct)'}
                              </span>
                            </p>
                            <p className="text-xs font-semibold text-on-surface leading-snug">
                              {correctOpt
                                ? `${correctOpt.id}. ${isTl ? correctOpt.tl : correctOpt.en}`
                                : question.correctOptionId}
                            </p>
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="p-3.5 rounded-lg border bg-error-container/30 border-error/30">
                              <p className="text-[11px] font-bold text-error mb-1">
                                {isTl ? 'Iyong Sagot' : 'Your Answer'}
                              </p>
                              <p className="text-xs font-semibold text-on-surface leading-snug">
                                {userOpt
                                  ? `${userOpt.id}. ${isTl ? userOpt.tl : userOpt.en}`
                                  : isTl
                                  ? 'Walang napiling sagot'
                                  : 'No option selected'}
                              </p>
                            </div>

                            <div className="p-3.5 rounded-lg border bg-tertiary-fixed/20 border-tertiary/30">
                              <p className="text-[11px] font-bold text-tertiary mb-1">
                                {isTl ? 'Tamang Sagot' : 'Correct Answer'}
                              </p>
                              <p className="text-xs font-semibold text-on-surface leading-snug">
                                {correctOpt
                                  ? `${correctOpt.id}. ${isTl ? correctOpt.tl : correctOpt.en}`
                                  : question.correctOptionId}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* LTO Driving Instructor Explanation */}
                        <div className="rounded-lg bg-primary-fixed/25 border border-primary/15 p-4 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-display font-bold text-primary inline-flex items-center gap-1.5">
                              <Scale className="w-3.5 h-3.5 text-secondary" />
                              <span>
                                {isTl
                                  ? 'Paliwanag ng LTO Instructor at Batas'
                                  : 'LTO Driving Instructor Explanation & Legal Citation'}
                              </span>
                            </span>
                            <span className="font-mono font-semibold text-on-primary-fixed-variant">
                              {question.lawCitation}
                            </span>
                          </div>
                          <p className="text-xs text-on-primary-fixed leading-relaxed">
                            {isTl ? question.explanation.tl : question.explanation.en}
                          </p>
                          {isDual && (
                            <p className="text-[11px] text-on-primary-fixed-variant italic">
                              {question.explanation.tl}
                            </p>
                          )}
                          <p className="text-xs font-semibold text-primary pt-1 flex items-start gap-1.5">
                            <Lightbulb className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                            <span>
                              {isTl ? 'Tandaan: ' : 'Rule of Thumb: '}
                              {isTl
                                ? question.ruleOfThumb.tl
                                : question.ruleOfThumb.en}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Recommended Next Step CTA Bar */}
        <section className="bg-primary text-on-primary rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 no-print">
          <div className="space-y-1">
            <p className="text-xs font-bold text-secondary-container">
              {isTl ? 'Susunod na Hakbang sa Pag-aaral' : 'Recommended Next Step'}
            </p>
            <h3 className="font-display font-bold text-lg">
              {missedItems.length > 0
                ? isTl
                  ? `Sanayin muli ang ${missedItems.length} Maling Tanong sa Study Mode`
                  : `Practice Your ${missedItems.length} Missed Question${missedItems.length > 1 ? 's' : ''} in Study Mode`
                : isTl
                ? 'Napakahusay! Subukan ang isa pang opisyal na LTMS track.'
                : 'Outstanding mastery! Ready for your next official LTMS track.'}
            </h3>
            <p className="text-xs text-primary-fixed opacity-90">
              {missedItems.length > 0
                ? isTl
                  ? 'Agarang makikita ang tamang sagot at legal na batayan sa bawat tanong.'
                  : 'Focused untimed remediation drill with immediate Philippine traffic law citations.'
                : isTl
                ? 'Bumalik sa dashboard upang pumili ng bagong pagsusulit.'
                : 'Return to the dashboard to explore Professional DL, Add DL Code, or CDE Renewal modules.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {missedItems.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  onPracticeMissed(
                    missedItems.map((m) => m.question.id),
                    `Missed Questions Drill (${result.title})`
                  )
                }
                className="px-5 py-2.5 rounded-lg bg-secondary-container text-on-secondary-fixed font-display font-bold text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>
                  {isTl
                    ? `Sanayin ang ${missedItems.length} Mali`
                    : `Practice ${missedItems.length} Missed Items`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onBackDashboard}
              className="px-4 py-2.5 rounded-lg bg-surface-container-lowest/15 hover:bg-surface-container-lowest/25 text-on-primary font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              {isTl ? 'Bumalik sa Dashboard' : 'Back to Dashboard'}
            </button>
          </div>
        </section>
      </div>
      </div>
    </div>
  );
}
