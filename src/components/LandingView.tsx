import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Languages,
  Printer,
  ShieldCheck,
  User,
} from 'lucide-react';
import type { ExamCategory, LanguageMode } from '../types';
import { OFFICIAL_EXAM_REFERENCE_TABLE } from '../data/examCatalog';
import { LTO_QUESTIONS } from '../data/questions';
import { LtoEmblemSvg, RoadSignVisual } from './RoadSignSvg';

interface LandingViewProps {
  initialName: string;
  language: LanguageMode;
  onLanguageChange: (lang: LanguageMode) => void;
  onSubmitName: (name: string, targetCategory?: ExamCategory) => void;
  onContinueGuest: () => void;
}

export function LandingView({
  initialName,
  language,
  onLanguageChange,
  onSubmitName,
  onContinueGuest,
}: LandingViewProps) {
  const [nameInput, setNameInput] = useState(initialName);
  const [selectedGoal, setSelectedGoal] = useState<ExamCategory | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const isTl = language === 'tl';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setErrorMessage(
        isTl
          ? 'Pakilagay ang iyong pangalan upang magpatuloy, o piliin ang Magpatuloy bilang Bisita.'
          : 'Please enter your name to personalize your reviewer, or choose Continue as Guest.'
      );
      return;
    }
    setErrorMessage('');
    onSubmitName(trimmed, selectedGoal || undefined);
  };

  const goals: { id: ExamCategory; en: string; tl: string }[] = [
    { id: 'tdc', en: 'TDC (Student)', tl: 'TDC (Student)' },
    { id: 'non-prof', en: 'Non-Prof DL', tl: 'Non-Prof DL' },
    { id: 'prof', en: 'Prof DL', tl: 'Prof DL' },
    { id: 'add-code', en: 'Add DL Code', tl: 'Add DL Code' },
    { id: 'cde', en: 'CDE Renewal', tl: 'CDE Renewal' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-surface-container-low via-surface to-background">
      {/* Minimal Distraction-Free Top Bar */}
      <header className="w-full border-b border-surface-container-high bg-surface/90 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 whitespace-nowrap">
            <LtoEmblemSvg className="w-8 h-8 shrink-0" />
            <span className="font-display font-extrabold text-[17px] text-primary tracking-tight">
              LTO Exam Master PH
            </span>
          </div>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center bg-surface-container p-0.5 rounded-lg"
          >
            {(
              [
                { id: 'en', label: 'EN' },
                { id: 'tl', label: 'TL' },
                { id: 'dual', label: 'EN+TL' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onLanguageChange(opt.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  language === opt.id
                    ? 'bg-surface-container-lowest text-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Centered Hero Split */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10 lg:py-14">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Value Proposition & Name Entry Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-bold text-secondary tracking-wide">
                {isTl
                  ? 'Filipino Driver’s Manual & LTMS Portal Reviewer (RA 4136 / RA 10930)'
                  : 'Filipino Driver’s Manual & LTMS Portal Reviewer (RA 4136 / RA 10930)'}
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-primary leading-[1.12] tracking-tight text-balance">
                {isTl
                  ? 'Ipasa ang Iyong Pagsusulit sa LTO nang May Kumpiyansa.'
                  : 'Pass Your Philippine LTO Written Exam on the First Try.'}
              </h1>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-xl">
                {isTl
                  ? 'Kumpletong bilingual (English & Tagalog) reviewer para sa TDC, Non-Pro, Pro, Add DL Code, at CDE Renewal — may opisyal na timer, inline road signs, achievement badges, at printable PDF exam summary.'
                  : 'Complete bilingual (English & Tagalog) theoretical reviewer for TDC, Non-Professional, Professional, Add DL Code, and CDE Renewal — with official timers, visual road signs, achievement tracking, and printable PDF reports.'}
              </p>
            </div>

            {/* Name Entry Card */}
            <form
              onSubmit={handleSubmit}
              className="bg-surface-container-lowest border border-surface-container-high rounded-2xl p-5 sm:p-6 shadow-sm space-y-5 max-w-xl"
            >
              <div className="space-y-2">
                <label
                  htmlFor="examinee-name-input"
                  className="block font-display font-bold text-sm text-primary"
                >
                  {isTl
                    ? 'Ilagay ang Iyong Buong Pangalan'
                    : 'Enter Your Full Name to Begin'}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="examinee-name-input"
                    type="text"
                    value={nameInput}
                    onChange={(e) => {
                      setNameInput(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    placeholder={
                      isTl
                        ? 'Hal. Maria Clara Santos'
                        : 'e.g., Maria Clara Santos'
                    }
                    maxLength={60}
                    autoFocus
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface-container-low border border-surface-container-high text-sm font-medium text-primary placeholder:text-on-surface-variant/75 focus:outline-none focus:bg-surface-container-lowest focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                {errorMessage ? (
                  <p className="text-xs font-semibold text-error" role="alert">
                    {errorMessage}
                  </p>
                ) : (
                  <p className="text-xs text-on-surface-variant">
                    {isTl
                      ? 'Naka-save lamang sa iyong browser (local storage) at lalabas sa iyong dashboard at printable PDF exam summary.'
                      : 'Stored privately in your browser’s local storage to personalize your dashboard and printable PDF exam reports.'}
                  </p>
                )}
              </div>

              {/* Optional Target Licensing Track */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-on-surface-variant">
                  {isTl
                    ? 'Opsyonal: Piliin ang Target mong LTO Exam'
                    : 'Optional: Jump Straight to a Target Track'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {goals.map((g) => {
                    const isSelected = selectedGoal === g.id;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() =>
                          setSelectedGoal((prev) => (prev === g.id ? null : g.id))
                        }
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          isSelected
                            ? 'bg-primary text-on-primary shadow-xs'
                            : 'bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container'
                        }`}
                      >
                        {isTl ? g.tl : g.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit + Guest Fallback */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 py-3 px-5 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-display font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {selectedGoal
                      ? isTl
                        ? 'Magpatuloy sa Napiling Exam'
                        : 'Continue to Selected Exam'
                      : isTl
                      ? 'Pumasok sa Reviewer Dashboard'
                      : 'Enter Reviewer Dashboard'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onContinueGuest}
                  className="py-2.5 px-4 rounded-xl text-xs font-semibold text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isTl ? 'Bilang Bisita' : 'Continue as Guest'}
                </button>
              </div>
            </form>

            {/* Key Platform Highlights (Unboxed Clean Row) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 max-w-xl text-xs">
              <div className="flex items-start gap-2.5">
                <Languages className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-primary">EN / TL Bilingual</p>
                  <p className="text-on-surface-variant mt-0.5">
                    {isTl
                      ? 'Lumipat ng wika habang nag-eexam.'
                      : 'Toggle languages mid-exam seamlessly.'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Award className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-primary">Local Progress &amp; Badges</p>
                  <p className="text-on-surface-variant mt-0.5">
                    {isTl
                      ? 'Subaybayan ang marka at achievements.'
                      : 'Track readiness and unlock 8 badges.'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Printer className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-primary">Printable PDF Report</p>
                  <p className="text-on-surface-variant mt-0.5">
                    {isTl
                      ? 'I-print ang iyong resulta at paliwanag.'
                      : 'Export formatted result summaries.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Official LTMS Exam Benchmarks & Visual Sign Preview */}
          <div className="lg:col-span-5">
            <div className="bg-primary text-on-primary rounded-2xl p-6 shadow-md space-y-5">
              <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-secondary-container">
                    {isTl ? 'Opisyal na Pamantayan ng LTO' : 'Official LTMS Exam Coverage'}
                  </p>
                  <h2 className="font-display font-bold text-lg text-white mt-0.5">
                    {isTl
                      ? `5 Modules · ${LTO_QUESTIONS.length} Verified Items`
                      : `5 Exam Modules · ${LTO_QUESTIONS.length} Verified Items`}
                  </h2>
                </div>
                <ShieldCheck className="w-6 h-6 text-secondary-container shrink-0" />
              </div>

              {/* Road Signs Visual Trio */}
              <div className="grid grid-cols-3 gap-3 bg-white/10 rounded-xl p-3.5">
                <div className="flex flex-col items-center gap-1.5 text-center">
                  <div className="w-16 h-16 rounded-lg bg-white p-1.5 flex items-center justify-center">
                    <RoadSignVisual visualId="stop" className="w-13 h-13" />
                  </div>
                  <span className="text-[10px] font-semibold text-white/90">
                    Regulatory
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1.5 text-center">
                  <div className="w-16 h-16 rounded-lg bg-white p-1.5 flex items-center justify-center">
                    <RoadSignVisual
                      visualId="pedestrian-crossing"
                      className="w-13 h-13"
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-white/90">
                    Warning
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1.5 text-center">
                  <div className="w-16 h-16 rounded-lg bg-white p-1.5 flex items-center justify-center">
                    <RoadSignVisual
                      visualId="intersection-4way"
                      className="w-13 h-13"
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-white/90">
                    Right of Way
                  </span>
                </div>
              </div>

              {/* Compact 5-Module Benchmark List */}
              <ul className="space-y-2.5 text-xs">
                {OFFICIAL_EXAM_REFERENCE_TABLE.map((row) => (
                  <li
                    key={row.category}
                    className="flex items-center justify-between gap-3 py-1.5 border-b border-white/10 last:border-b-0"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-secondary-container shrink-0" />
                      <span className="font-semibold text-white truncate">
                        {row.moduleLabel.replace(/^Module \d:\s*/, '')}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-secondary-container font-bold whitespace-nowrap tabular-nums shrink-0">
                      {row.passingScore} · {row.timeLimit}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="text-[11px] text-white/75 leading-relaxed pt-1">
                {isTl
                  ? 'Nakaayon sa Filipino Driver’s Manual, RA 4136, RA 10930, RA 10913, RA 10054, at RA 10586.'
                  : 'Aligned with the Filipino Driver’s Manual, RA 4136, RA 10930, RA 10913, RA 10054, and RA 10586.'}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
