import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  Car,
  Check,
  CheckCircle2,
  FileText,
  GraduationCap,
  Pencil,
  Play,
  PlusCircle,
  Scale,
  ShieldCheck,
  Signpost,
  Timer,
  Truck,
  Zap,
} from 'lucide-react';
import type {
  ExamCategory,
  ExamSessionResult,
  LanguageMode,
  TopicDomain,
} from '../types';
import { DOMAIN_LABELS, EXAM_TRACKS } from '../data/examCatalog';
import { LTO_QUESTIONS } from '../data/questions';
import { Achievements } from './Achievements';

interface DashboardViewProps {
  language: LanguageMode;
  history: ExamSessionResult[];
  learnerName: string;
  onLearnerNameChange: (name: string) => void;
  onLanguageChange: (lang: LanguageMode) => void;
  onOpenConfig: (category: ExamCategory) => void;
  onStartQuick10: () => void;
  onStartWeakDrill: () => void;
  onOpenStudyGuide: () => void;
}

export function DashboardView({
  language,
  history,
  learnerName,
  onLearnerNameChange,
  onLanguageChange,
  onOpenConfig,
  onStartQuick10,
  onStartWeakDrill,
  onOpenStudyGuide,
}: DashboardViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'new-dl' | 'renewal' | 'signs'>('all');
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(learnerName);
  const isTl = language === 'tl';

  // Compute live Readiness Index, stats & weakest domain strictly from user's local storage history
  const stats = useMemo(() => {
    const practicedSet = new Set<string>();
    let totalAnswered = 0;
    let totalCorrect = 0;
    let passedTests = 0;
    const missedIds = new Set<string>();
    const domainCounts: Record<TopicDomain, { correct: number; total: number }> = {
      signs: { correct: 0, total: 0 },
      'right-of-way': { correct: 0, total: 0 },
      'laws-fines': { correct: 0, total: 0 },
      'vehicle-safety': { correct: 0, total: 0 },
    };

    history.forEach((session) => {
      if (session.passed) passedTests += 1;
      totalAnswered += session.totalItems;
      totalCorrect += session.correctCount;
      session.questionIds.forEach((qid) => {
        practicedSet.add(qid);
        const q = LTO_QUESTIONS.find((item) => item.id === qid);
        if (q) {
          domainCounts[q.domain].total += 1;
          if (session.answers[qid] === q.correctOptionId) {
            domainCounts[q.domain].correct += 1;
          } else {
            missedIds.add(qid);
          }
        }
      });
    });

    const avgAccuracy =
      totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 1000) / 10 : 0;
    const readinessIndex =
      history.length > 0
        ? Math.min(
            99,
            Math.round(
              avgAccuracy * 0.75 +
                Math.min(100, (practicedSet.size / LTO_QUESTIONS.length) * 100) * 0.25
            )
          )
        : 0;

    // Identify weakest attempted domain dynamically
    let weakestDomain: { domain: TopicDomain; accuracy: number } | null = null;
    for (const domain of Object.keys(domainCounts) as TopicDomain[]) {
      const entry = domainCounts[domain];
      if (entry.total > 0) {
        const acc = Math.round((entry.correct / entry.total) * 100);
        if (!weakestDomain || acc < weakestDomain.accuracy) {
          weakestDomain = { domain, accuracy: acc };
        }
      }
    }

    return {
      readinessIndex,
      practicedCount: practicedSet.size,
      totalBank: LTO_QUESTIONS.length,
      passedTests,
      totalTests: history.length,
      avgAccuracy,
      missedCount: missedIds.size,
      weakestDomain,
    };
  }, [history]);

  const filteredTracks = useMemo(() => {
    if (categoryFilter === 'all') return EXAM_TRACKS;
    return EXAM_TRACKS.filter((t) => t.filterGroup === categoryFilter);
  }, [categoryFilter]);

  const getTrackIcon = (id: ExamCategory) => {
    switch (id) {
      case 'tdc':
        return GraduationCap;
      case 'non-prof':
        return Car;
      case 'prof':
        return Truck;
      case 'add-code':
        return PlusCircle;
      case 'cde':
        return ShieldCheck;
      case 'signs':
        return Signpost;
    }
  };

  // Compute per-category mastery strictly from user history (0% until attempted)
  const getCategoryMastery = (id: ExamCategory): number => {
    const matching = history.filter((h) => h.category === id);
    if (matching.length === 0) {
      return 0;
    }
    const best = Math.max(...matching.map((m) => m.scorePercent));
    return Math.round(best);
  };

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    onLearnerNameChange(nameDraft.trim());
    setEditingName(false);
  };

  const displayName = learnerName.trim() || (isTl ? 'Aplikante' : 'Driver Applicant');

  const circumference = 2 * Math.PI * 50;
  const strokeDashoffset = circumference * (1 - stats.readinessIndex / 100);

  return (
    <div className="flex flex-col w-full">
      {/* Hero & Readiness Dashboard Section */}
      <section className="w-full bg-gradient-to-b from-surface-container-low via-surface to-background px-4 sm:px-6 pt-6 pb-10">
        <div className="max-w-6xl mx-auto flex flex-col gap-6">
          {/* Authority Context Strip & Language Mode Selector */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-surface-container-high">
            <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant font-medium">
              <span className="font-bold text-primary">LTMS Standard 2025–2026</span>
              <span aria-hidden="true">·</span>
              <span>Republic Act No. 4136 &amp; RA 10930 Aligned</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{stats.totalBank} Verified Bilingual Items</span>
            </div>

            {/* Interactive Language Mode Control */}
            <div
              role="group"
              aria-label="Display language"
              className="inline-flex items-center gap-1 bg-surface-container p-1 rounded-lg self-start sm:self-auto"
            >
              {(
                [
                  { id: 'en', label: 'English' },
                  { id: 'tl', label: 'Tagalog' },
                  { id: 'dual', label: 'EN + TL' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onLanguageChange(item.id)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    language === item.id
                      ? 'bg-primary text-on-primary shadow-xs'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* User Greeting */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-bold text-secondary tracking-wide">
                {isTl
                  ? 'Portal ng Pagbabalik-Aral sa Land Transportation Office'
                  : 'Philippine Land Transportation Office Reviewer Portal'}
              </p>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-primary tracking-tight text-balance">
                {learnerName.trim()
                  ? `Mabuhay, ${learnerName.trim()}!`
                  : 'Mabuhay!'}{' '}
                <span className="font-sans font-normal text-lg sm:text-xl text-on-surface-variant block sm:inline">
                  {isTl
                    ? 'Handa ka na ba sa iyong pagsusulit sa LTO ngayon?'
                    : 'Ready for your LTO licensing review today?'}
                </span>
              </h1>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {isTl
                  ? 'Sanayin ang iyong kaalaman sa batas-trapiko, kumuha ng timed LTMS mock exams, at kabisaduhin ang mga senyas ng kalsada sa Pilipinas.'
                  : 'Master Filipino Driver’s Manual competencies, rehearse timed LTMS mock simulations, and verify Philippine road sign recognition before visiting your district office.'}
              </p>
            </div>

            {/* Editable Local Profile Name (used on printable PDF Exam Reports) */}
            <div className="text-left lg:text-right text-xs text-on-surface-variant">
              <p className="font-semibold text-primary">
                {isTl ? 'Pangalan ng Aplikante (Para sa PDF Report)' : 'Examinee Profile (Local Storage)'}
              </p>
              {editingName ? (
                <form
                  onSubmit={handleSaveName}
                  className="mt-1 inline-flex items-center gap-1.5"
                >
                  <input
                    type="text"
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    placeholder={isTl ? 'Ilagay ang iyong pangalan' : 'Enter your full name'}
                    maxLength={60}
                    autoFocus
                    className="px-2.5 py-1 rounded-md bg-surface-container-lowest border border-primary/40 text-xs text-primary focus:outline-none focus:ring-2 focus:ring-primary w-44"
                  />
                  <button
                    type="submit"
                    aria-label="Save name"
                    className="p-1.5 rounded-md bg-primary text-on-primary cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setNameDraft(learnerName);
                    setEditingName(true);
                  }}
                  className="mt-0.5 inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  <span>{displayName}</span>
                  <Pencil className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Main Readiness Dashboard Card */}
          <div className="w-full bg-surface-container-lowest rounded-xl border border-surface-container-high shadow-sm p-5 sm:p-7">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Left: SVG Dual Gauge Meter */}
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-center gap-5 bg-surface-container-low/70 p-5 rounded-xl">
                <div className="relative w-40 h-40 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="transparent"
                      stroke="currentColor"
                      strokeWidth="10"
                      className="text-surface-container-highest"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="transparent"
                      stroke="currentColor"
                      strokeWidth="10"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                      className="text-secondary-container transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-display font-extrabold text-3xl text-primary tabular-nums leading-none">
                      {stats.readinessIndex}%
                    </span>
                    <span className="text-[11px] font-semibold text-on-surface-variant mt-1">
                      {isTl ? 'Kahandaan' : 'Readiness Index'}
                    </span>
                    <span className="text-[11px] font-bold text-tertiary mt-0.5">
                      {stats.totalTests === 0
                        ? isTl
                          ? 'Handa nang Magsimula'
                          : 'No Runs Yet'
                        : stats.readinessIndex >= 80
                        ? isTl
                          ? 'Pasado sa Target'
                          : 'On Target'
                        : isTl
                        ? 'Kailangan ng Ensayo'
                        : 'Building Mastery'}
                    </span>
                  </div>
                </div>

                <div className="text-center sm:text-left lg:text-center">
                  <p className="font-display font-bold text-sm text-primary">
                    {isTl ? 'LTO Passing Standard: ' : 'LTO Passing Standard: '}
                    <span className="text-secondary">80% (48/60)</span>
                  </p>
                  <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                    {isTl
                      ? 'Hindi bababa sa 48/60 (80% sa ilalim ng RA 10930 IRR) para sa TDC, Non-Pro, Pro at Add DL Code; 13/25 (50%) para sa Untimed CDE Renewal.'
                      : 'At least 48/60 (80% under RA 10930 IRR) for TDC, Non-Pro, Pro & Add DL Code; 13/25 (50%) for Untimed CDE Renewal.'}
                  </p>
                </div>
              </div>

              {/* Right: Metrics Grid + Target Area Remediation + Primary CTAs */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-surface-container-low p-4 rounded-lg">
                    <div className="flex items-center justify-between text-on-surface-variant mb-1.5">
                      <span className="text-xs font-semibold">
                        {isTl ? 'Mga Nasagutan' : 'Bank Practiced'}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex items-baseline gap-1 font-mono tabular-nums">
                      <span className="font-display font-bold text-xl text-primary">
                        {stats.practicedCount}
                      </span>
                      <span className="text-xs text-on-surface-variant">/ {stats.totalBank}</span>
                    </div>
                    <div className="w-full bg-surface-container h-1.5 rounded-full mt-2.5 overflow-hidden">
                      <div
                        className="bg-primary h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.min(100, Math.round((stats.practicedCount / stats.totalBank) * 100))}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="bg-surface-container-low p-4 rounded-lg">
                    <div className="flex items-center justify-between text-on-surface-variant mb-1.5">
                      <span className="text-xs font-semibold">
                        {isTl ? 'Mga Pasadong Exam' : 'Tests Passed'}
                      </span>
                      <Award className="w-4 h-4 text-secondary" />
                    </div>
                    <div className="flex items-baseline gap-1 font-mono tabular-nums">
                      <span className="font-display font-bold text-xl text-primary">
                        {stats.passedTests}
                      </span>
                      <span className="text-xs text-on-surface-variant">
                        / {stats.totalTests} {isTl ? 'kabuuan' : 'runs'}
                      </span>
                    </div>
                    <div className="w-full bg-surface-container h-1.5 rounded-full mt-2.5 overflow-hidden">
                      <div
                        className="bg-secondary-container h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${stats.totalTests > 0 ? Math.round((stats.passedTests / stats.totalTests) * 100) : 0}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="bg-surface-container-low p-4 rounded-lg">
                    <div className="flex items-center justify-between text-on-surface-variant mb-1.5">
                      <span className="text-xs font-semibold">
                        {isTl ? 'Katumpakan' : 'Avg. Accuracy'}
                      </span>
                      <ShieldCheck className="w-4 h-4 text-tertiary" />
                    </div>
                    <div className="flex items-baseline gap-1.5 font-mono tabular-nums">
                      <span className="font-display font-bold text-xl text-primary">
                        {stats.avgAccuracy.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-surface-container h-1.5 rounded-full mt-2.5 overflow-hidden">
                      <div
                        className="bg-tertiary h-full rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, stats.avgAccuracy)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Dynamic Targeted Remediation / Onboarding Callout */}
                {stats.totalTests === 0 ? (
                  <div className="bg-primary-fixed/30 border border-primary/15 p-4 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <Zap className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-primary">
                          {isTl
                            ? 'Simulan ang Iyong Baseline Diagnostic'
                            : 'Start Your Baseline Diagnostic'}
                        </p>
                        <p className="text-xs text-on-surface mt-0.5 leading-relaxed">
                          {isTl
                            ? 'Kumpletuhin ang iyong unang pagsusulit upang maitala ang iyong Readiness Index, mga maling paksa, at mga Achievement badge.'
                            : 'Complete your first practice run to populate your Readiness Index, pinpoint weak LTO domains, and unlock Achievement badges.'}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onStartQuick10}
                      className="px-3 py-1.5 rounded-lg bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
                    >
                      {isTl ? 'Quick 10 Drill' : 'Start Quick 10'}
                    </button>
                  </div>
                ) : (
                  <div className="bg-error-container/35 border border-error/15 p-4 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-error shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-on-error-container">
                          {isTl ? 'Pangunahing Paksang Dapat Balikan' : 'Target Area for Revision'}
                          {stats.missedCount > 0 && (
                            <span className="ml-2 font-mono tabular-nums">
                              ({stats.missedCount} {isTl ? 'maling tanong' : 'missed items'})
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-on-surface mt-0.5 leading-relaxed">
                          {stats.weakestDomain ? (
                            <>
                              <strong>
                                {isTl
                                  ? DOMAIN_LABELS[stats.weakestDomain.domain].title.tl
                                  : DOMAIN_LABELS[stats.weakestDomain.domain].title.en}
                                :
                              </strong>{' '}
                              <span className="font-mono font-semibold tabular-nums">
                                {stats.weakestDomain.accuracy}%
                              </span>{' '}
                              {isTl
                                ? 'katumpakan batay sa iyong mga natapos na exam.'
                                : 'accuracy across your completed sessions.'}
                            </>
                          ) : (
                            <span>
                              {isTl
                                ? 'Balikan ang mga nakaraang tanong upang mapanatili ang iyong marka.'
                                : 'Revisit missed questions to strengthen weak competencies.'}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onStartWeakDrill}
                      className="px-3 py-1.5 rounded-lg bg-surface-container-lowest border border-error/25 text-xs font-bold text-error hover:bg-error hover:text-on-error transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
                    >
                      {isTl ? 'Sanayin Ngayon' : 'Drill Weak Items'}
                    </button>
                  </div>
                )}

                {/* Primary CTA Row */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenConfig('non-prof')}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-on-primary py-3 px-5 rounded-lg font-display font-bold text-sm hover:bg-primary-container transition-colors cursor-pointer"
                  >
                    <span>{isTl ? 'Simulan ang Mock Exam' : 'Configure & Start Exam'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenConfig('add-code')}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-surface-container-high text-primary hover:bg-surface-container-highest py-3 px-5 rounded-lg font-display font-bold text-sm transition-colors cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>{isTl ? 'Add DL Code Module' : 'Add DL Code Upgrade'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official LTMS Reviewer Categories (6-Card Grid) */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="space-y-1">
            <p className="text-xs font-bold text-secondary">
              {isTl ? 'Opisyal na Kurikulum ng LTMS' : 'Official LTMS Curriculum Modules'}
            </p>
            <h2 className="font-display font-bold text-2xl text-primary tracking-tight">
              {isTl ? 'Piliin ang Kategorya ng Pagsusulit' : 'Select Your Licensing Exam Category'}
            </h2>
            <p className="text-sm text-on-surface-variant max-w-2xl">
              {isTl
                ? 'Kumpletong reviewer na nakaayon sa Filipino Driver’s Manual at mga pamantayan ng LTO.'
                : 'Synchronized with the Filipino Driver’s Manual and official LTMS portal passing benchmarks.'}
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter exam categories"
            className="inline-flex items-center gap-1 bg-surface-container p-1 rounded-lg self-start md:self-auto overflow-x-auto max-w-full"
          >
            {(
              [
                { id: 'all', en: 'All (6)', tl: 'Lahat (6)' },
                { id: 'new-dl', en: 'New DL & Add Code', tl: 'Bagong DL' },
                { id: 'renewal', en: 'Renewal', tl: 'Renewal' },
                { id: 'signs', en: 'Road Signs', tl: 'Senyas' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={categoryFilter === tab.id}
                onClick={() => setCategoryFilter(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryFilter === tab.id
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {isTl ? tab.tl : tab.en}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTracks.map((track) => {
            const Icon = getTrackIcon(track.id);
            const mastery = getCategoryMastery(track.id);
            const isFeatured = track.id === 'non-prof';

            return (
              <article
                key={track.id}
                className="bg-surface-container-lowest rounded-xl border border-surface-container-high p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        track.id === 'non-prof'
                          ? 'bg-secondary-container/25 text-secondary'
                          : track.id === 'cde'
                          ? 'bg-tertiary-container text-tertiary-fixed'
                          : track.id === 'signs'
                          ? 'bg-error-container/60 text-error'
                          : 'bg-primary/10 text-primary'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-right text-xs text-on-surface-variant font-mono">
                      <span>{track.code}</span>
                      {track.highlightTag && (
                        <p className="font-sans font-bold text-secondary text-[11px] mt-0.5">
                          {isTl ? track.highlightTag.tl : track.highlightTag.en}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-lg text-primary leading-snug">
                      {isTl ? track.title.tl : track.title.en}
                    </h3>
                    <p className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                      {isTl ? track.description.tl : track.description.en}
                    </p>
                  </div>

                  <p className="text-xs font-semibold text-primary-container">
                    {isTl ? track.badgeSummary.tl : track.badgeSummary.en}
                  </p>
                </div>

                <div className="pt-3 border-t border-surface-container space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-xs text-on-surface-variant mb-1.5">
                      <span>{isTl ? 'Antas ng Kaalaman' : 'Mastery Level'}</span>
                      <span className="font-mono font-bold text-primary tabular-nums">
                        {mastery}%
                      </span>
                    </div>
                    <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          mastery >= 80
                            ? 'bg-tertiary'
                            : mastery >= 60
                            ? 'bg-secondary-container'
                            : 'bg-primary'
                        }`}
                        style={{ width: `${mastery}%` }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      track.id === 'signs'
                        ? onOpenStudyGuide()
                        : onOpenConfig(track.id)
                    }
                    className={`w-full py-2.5 px-4 rounded-lg font-display font-bold text-sm transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                      isFeatured
                        ? 'bg-primary text-on-primary hover:bg-primary-container'
                        : 'bg-surface-container hover:bg-primary hover:text-on-primary text-primary'
                    }`}
                  >
                    {track.id === 'signs' ? (
                      <>
                        <BookOpen className="w-4 h-4" />
                        <span>{isTl ? 'Buksan ang Flashcards' : 'Browse Sign Flashcards'}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        <span>{isTl ? 'Buksan ang Reviewer' : 'Configure & Practice'}</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Achievements & Competency Badges Section */}
      <Achievements history={history} language={language} />

      {/* High-Impact Practice Drills & Advisory */}
      <section className="w-full bg-surface-container-low/80 py-10 px-4 sm:px-6 border-t border-surface-container-high">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-display font-bold text-xl text-primary">
                {isTl ? 'Mabilisang Pagsasanay at Gabay' : 'High-Impact Practice Drills'}
              </h2>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {isTl
                  ? 'Idinisenyo para sa mabilisang review bago ang iskedyul mo sa LTO.'
                  : 'Rapid testing utilities built for daily study sessions before your LTO district appointment.'}
              </p>
            </div>
            <span className="text-xs font-bold text-secondary">
              {isTl ? 'Bilingual EN / TL Support' : 'Instant EN / TL Switching'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-surface-container-lowest p-5 rounded-xl border border-surface-container-high flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-lg bg-secondary-container/25 text-secondary flex items-center justify-center">
                  <Timer className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-base text-primary">
                  {isTl ? 'Opisyal na Mock Simulator' : 'Official LTMS Simulator'}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {isTl
                    ? 'May mahigpit na countdown timer, question navigator grid na may Flag status, at kumpletong score breakdown sa dulo.'
                    : 'Strict 60-minute countdown clock, flagged question navigator grid, and full competency diagnostics upon submission.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenConfig('non-prof')}
                className="w-full py-2.5 px-4 rounded-lg bg-secondary-container text-on-secondary-fixed font-display font-bold text-sm hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>{isTl ? 'Ilunsad ang Simulator' : 'Launch Simulator'}</span>
              </button>
            </div>

            <div className="bg-surface-container-lowest p-5 rounded-xl border border-surface-container-high flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-base text-primary">
                  {isTl ? 'Daily Quick 10 Drill' : 'Daily Quick 10 Study Drill'}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {isTl
                    ? '10 random na tanong sa Study Mode na may agarang paliwanag at legal na batayan sa bawat sagot.'
                    : '10 randomized high-yield questions in Study Mode with immediate right/wrong feedback and Philippine law citations.'}
                </p>
              </div>
              <button
                type="button"
                onClick={onStartQuick10}
                className="w-full py-2.5 px-4 rounded-lg bg-surface-container hover:bg-primary hover:text-on-primary text-primary font-display font-bold text-sm transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                <span>{isTl ? 'Simulan ang Quick 10' : 'Start Quick 10 Drill'}</span>
              </button>
            </div>

            <div className="bg-surface-container-lowest p-5 rounded-xl border border-surface-container-high flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-lg bg-tertiary-container text-tertiary-fixed flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-base text-primary">
                  {isTl ? 'Gabay sa Senyas at Batas' : 'Signs & Traffic Laws Cheatsheet'}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {isTl
                    ? 'Kumpletong biswal na sanggunian ng mga regulatory, warning, informative signs at buod ng RA 4136, RA 10930, at RA 10913.'
                    : 'Visual SVG reference of Philippine regulatory, warning, and informative signs plus RA 4136, RA 10930, and RA 10913 summaries.'}
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenStudyGuide}
                className="w-full py-2.5 px-4 rounded-lg bg-surface-container hover:bg-tertiary hover:text-on-tertiary text-primary font-display font-bold text-sm transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>{isTl ? 'Buksan ang Sanggunian' : 'Open Study Guide'}</span>
              </button>
            </div>
          </div>

          {/* Anti-Fixer & Legal Compliance Notice */}
          <div className="bg-surface-container-lowest border border-surface-container-high p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                <Scale className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-bold text-primary">
                  {isTl ? 'Paalala sa Edukasyon ng Drayber' : 'Driver Education Advisory'}
                </p>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  {isTl
                    ? 'Sumusunod sa Republic Act 10930 laban sa mga fixer at sa Republic Act 4136 para sa ligtas at disiplinadong pagmamaneho.'
                    : 'Aligned with Republic Act 10930 anti-fixer standards and Republic Act 4136 rules on road courtesy, right-of-way, and speed limits.'}
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-secondary whitespace-nowrap shrink-0">
              {isTl ? 'Zero Fixer Policy' : 'Zero Fixer Policy'}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
