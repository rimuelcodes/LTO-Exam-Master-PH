import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bike,
  BookOpen,
  Car,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Info,
  Play,
  ShieldCheck,
  Timer,
  Truck,
} from 'lucide-react';
import type {
  AddCodeTransition,
  ExamCategory,
  ExamConfig,
  LanguageMode,
  LearningMode,
  PoolMode,
} from '../types';
import { ADD_CODE_TRANSITIONS, EXAM_TRACKS } from '../data/examCatalog';
import {
  getPdfCoreQuestionsForCategory,
  LTO_QUESTIONS,
} from '../data/questions';

interface ExamConfigViewProps {
  initialCategory: ExamCategory;
  language: LanguageMode;
  missedCount: number;
  onLanguageChange: (lang: LanguageMode) => void;
  onBack: () => void;
  onLaunchExam: (config: ExamConfig) => void;
}

export function ExamConfigView({
  initialCategory,
  language,
  missedCount,
  onLanguageChange,
  onBack,
  onLaunchExam,
}: ExamConfigViewProps) {
  const [category, setCategory] = useState<ExamCategory>(
    initialCategory === 'signs' ? 'non-prof' : initialCategory
  );
  const [transition, setTransition] = useState<AddCodeTransition>('A-to-B');
  const [mode, setMode] = useState<LearningMode>('simulation');
  const [poolMode, setPoolMode] = useState<PoolMode>('official');
  const isTl = language === 'tl';

  const activeTrack = useMemo(
    () => EXAM_TRACKS.find((t) => t.id === category) || EXAM_TRACKS[1],
    [category]
  );

  const activeTransition = useMemo(
    () => ADD_CODE_TRANSITIONS.find((t) => t.id === transition) || ADD_CODE_TRANSITIONS[0],
    [transition]
  );

  // Exact Official PDF Core Module count for the active track
  const corePoolCount = useMemo(() => {
    if (category === 'add-code' && transition === 'B-to-C') {
      return 8;
    }
    const pdfCore = getPdfCoreQuestionsForCategory(category);
    if (pdfCore.length > 0) return pdfCore.length;
    return LTO_QUESTIONS.filter((q) => q.categories.includes(category)).length;
  }, [category, transition]);

  // Derived exam parameters
  const examParams = useMemo(() => {
    const officialItems =
      category === 'add-code'
        ? activeTransition.officialItems
        : activeTrack.officialItems;
    const timeLimitMinutes =
      category === 'add-code'
        ? activeTransition.timeLimitMinutes
        : activeTrack.timeLimitMinutes;
    const passingPercentage =
      category === 'add-code'
        ? activeTransition.passingPercentage
        : activeTrack.passingPercentage;

    const itemCount =
      poolMode === 'core'
        ? Math.max(5, corePoolCount)
        : Math.min(officialItems, LTO_QUESTIONS.length);

    const passingScore = Math.ceil((itemCount * passingPercentage) / 100);
    const maxMistakes = itemCount - passingScore;

    return {
      itemCount,
      officialItems,
      timeLimitMinutes,
      passingPercentage,
      passingScore,
      maxMistakes,
    };
  }, [category, activeTrack, activeTransition, poolMode, corePoolCount]);

  const handleLaunch = () => {
    const title =
      category === 'add-code'
        ? `Add DL Code: ${activeTransition.shortLabel}`
        : isTl
        ? activeTrack.title.tl
        : activeTrack.title.en;

    onLaunchExam({
      category,
      transition: category === 'add-code' ? transition : undefined,
      mode,
      language,
      poolMode,
      itemCount: examParams.itemCount,
      timeLimitMinutes: examParams.timeLimitMinutes,
      passingPercentage: examParams.passingPercentage,
      customTitle: title,
    });
  };

  const trackTabs: { id: ExamCategory; en: string; tl: string }[] = [
    { id: 'tdc', en: 'TDC (60)', tl: 'TDC (60)' },
    { id: 'non-prof', en: 'Non-Prof (60)', tl: 'Non-Prof (60)' },
    { id: 'prof', en: 'Prof (60)', tl: 'Prof (60)' },
    { id: 'add-code', en: 'Add DL Code (60)', tl: 'Add DL Code (60)' },
    { id: 'cde', en: 'CDE Renewal (25)', tl: 'CDE Renewal (25)' },
  ];

  const getTransitionIcons = (id: AddCodeTransition) => {
    if (id === 'A-to-B') return { From: Bike, To: Car };
    if (id === 'B-to-A') return { From: Car, To: Bike };
    return { From: Car, To: Truck };
  };

  const { From: FromIcon, To: ToIcon } = getTransitionIcons(transition);

  return (
    <div className="flex flex-col w-full pb-28">
      {/* Top Breadcrumb Strip */}
      <section className="w-full bg-surface-container-lowest border-b border-surface-container-high">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-container transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isTl ? 'Bumalik sa Dashboard' : 'Back to Dashboard'}</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-on-surface-variant font-medium">
            <ShieldCheck className="w-4 h-4 text-secondary shrink-0" />
            <span>Official LTMS Protocol (RA 4136 &amp; RA 10930)</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono font-semibold text-primary">{activeTrack.code}</span>
          </div>
        </div>
      </section>

      {/* Hero Header */}
      <section className="w-full bg-surface-container-low pt-6 pb-8 border-b border-surface-container-high">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
          {/* Exam Track Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Exam classification"
            className="inline-flex flex-wrap items-center gap-1 bg-surface-container p-1 rounded-xl"
          >
            {trackTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={category === tab.id}
                onClick={() => setCategory(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  category === tab.id
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {isTl ? tab.tl : tab.en}
              </button>
            ))}
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <p className="text-xs font-bold text-secondary">
                {isTl ? 'Paghahanda ng Pagsusulit' : 'Theoretical Examination Staging'}
              </p>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-primary tracking-tight text-balance">
                {category === 'add-code'
                  ? `Add DL Code: ${isTl ? activeTransition.title.tl : activeTransition.title.en}`
                  : isTl
                  ? activeTrack.title.tl
                  : activeTrack.title.en}
              </h1>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {category === 'add-code'
                  ? isTl
                    ? activeTransition.description.tl
                    : activeTransition.description.en
                  : isTl
                  ? activeTrack.description.tl
                  : activeTrack.description.en}
              </p>
            </div>

            {category === 'add-code' && (
              <div className="bg-surface-container-lowest border border-surface-container-high px-4 py-3 rounded-xl flex items-center gap-3 shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                    <FromIcon className="w-5 h-5" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-on-surface-variant" />
                  <div className="w-9 h-9 rounded-lg bg-primary text-on-primary flex items-center justify-center">
                    <ToIcon className="w-5 h-5" />
                  </div>
                </div>
                <div className="pl-3 border-l border-surface-container-high">
                  <p className="text-[11px] font-semibold text-on-surface-variant">Target Class</p>
                  <p className="font-display font-bold text-xs text-primary">
                    {activeTransition.targetClass}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Configuration Steps */}
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 space-y-8 pt-8">
        {/* STEP 1: Add DL Code Transition Selector (shown when Add DL Code selected) */}
        {category === 'add-code' && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary font-mono text-xs font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <h2 className="font-display font-bold text-base text-primary">
                  {isTl
                    ? 'Piliin ang Driver’s License Code Upgrade Track'
                    : 'Select Driver’s License Code Transition'}
                </h2>
              </div>
              <span className="text-xs text-on-surface-variant">
                {isTl
                  ? 'Naka-tailor ang mga tanong sa blind spots, turning radius, parking, at expressway'
                  : 'Tailored to vehicle blind spots, turning radius, parking & expressway rules'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ADD_CODE_TRANSITIONS.map((item) => {
                const isSelected = transition === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTransition(item.id)}
                    className={`text-left bg-surface-container-lowest p-5 rounded-xl transition-all flex flex-col justify-between gap-4 cursor-pointer ${
                      isSelected
                        ? 'ring-2 ring-primary shadow-md'
                        : 'border border-surface-container-high hover:border-primary/40 shadow-xs'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-secondary">
                          {isTl ? item.tag.tl : item.tag.en}
                        </span>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center ${
                            isSelected
                              ? 'bg-primary text-on-primary'
                              : 'border border-outline-variant text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-base text-primary leading-snug">
                        {isTl ? item.title.tl : item.title.en}
                      </h3>

                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        {isTl ? item.description.tl : item.description.en}
                      </p>

                      <p className="text-[11px] font-semibold text-primary-container pt-1">
                        {isTl ? item.focusTopics.tl : item.focusTopics.en}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-surface-container flex items-center justify-between text-xs font-mono tabular-nums">
                      <span className="font-bold text-primary">
                        {item.officialItems} Items
                      </span>
                      <span className="text-on-surface-variant">
                        {item.passingPercentage}% Pass · {item.timeLimitMinutes}m
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* STEP 2: Practice Environment (Study Mode vs LTO Simulation Mode) */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-full bg-primary text-on-primary font-mono text-xs font-bold flex items-center justify-center shrink-0">
                {category === 'add-code' ? '2' : '1'}
              </span>
              <h2 className="font-display font-bold text-base text-primary">
                {isTl ? 'Piliin ang Paraan ng Pag-aaral' : 'Choose Learning Mode'}
              </h2>
            </div>
            <span className="text-xs text-on-surface-variant">
              {isTl
                ? 'Pumili ng Study Mode o opisyal na timed Simulation Mode'
                : 'Select immediate legal rationales or strict timed kiosk simulation'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Study Mode */}
            <button
              type="button"
              onClick={() => setMode('study')}
              className={`text-left bg-surface-container-lowest p-6 rounded-xl transition-all flex flex-col justify-between gap-5 cursor-pointer ${
                mode === 'study'
                  ? 'ring-2 ring-primary shadow-md'
                  : 'border border-surface-container-high hover:border-primary/40'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-tertiary">
                    {isTl ? 'Walang Orasan · Agarang Paliwanag' : 'Untimed · Immediate Feedback'}
                  </span>
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      mode === 'study'
                        ? 'bg-primary text-on-primary'
                        : 'border-2 border-outline-variant text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-surface-container-high text-primary flex items-center justify-center shrink-0">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-primary">
                      {isTl ? 'Study Mode (Pag-aaral)' : 'Study Mode'}
                    </h3>
                    <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                      {isTl
                        ? 'Agad na ipinapakita ang tama o maling sagot kasama ang malinaw na paliwanag at batas ng Pilipinas.'
                        : 'Highlights the correct or wrong answer immediately upon selection and explains the exact Philippine law.'}
                    </p>
                  </div>
                </div>

                <ul className="bg-surface-container-low p-4 rounded-lg space-y-2 text-xs text-on-surface">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                    <span>
                      {isTl
                        ? 'Agarang pag-highlight ng tamang sagot sa bawat pili'
                        : 'Instant correct/wrong validation after every choice'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                    <span>
                      {isTl
                        ? 'Paliwanag na may batayan sa RA 4136, RA 10913, RA 10054, at JAO 2014-01'
                        : 'Clear legal rationale citing RA 4136, RA 10913, RA 10054 & JAO 2014-01'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                    <span>
                      {isTl
                        ? 'Malayang paglipat ng EN / TL at pag-bookmark ng mahihirap na tanong'
                        : 'Seamless mid-exam EN/TL switching & study bookmarking'}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-3 border-t border-surface-container flex items-center justify-between text-xs">
                <span className="text-on-surface-variant">
                  {isTl ? 'Inirerekomenda para sa pag-aaral' : 'Ideal for mastering traffic laws'}
                </span>
                <span className="font-bold text-primary">
                  {mode === 'study'
                    ? isTl
                      ? 'Aktibong Napili'
                      : 'Active Selection'
                    : isTl
                    ? 'Piliin ang Study Mode'
                    : 'Select Study Mode'}
                </span>
              </div>
            </button>

            {/* LTO Simulation Mode */}
            <button
              type="button"
              onClick={() => setMode('simulation')}
              className={`text-left bg-surface-container-lowest p-6 rounded-xl transition-all flex flex-col justify-between gap-5 cursor-pointer ${
                mode === 'simulation'
                  ? 'ring-2 ring-primary shadow-md'
                  : 'border border-surface-container-high hover:border-primary/40'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-secondary">
                    {isTl ? 'Opisyal na Kondisyon ng LTO Exam' : 'Official LTO Kiosk Conditions'}
                  </span>
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      mode === 'simulation'
                        ? 'bg-primary text-on-primary'
                        : 'border-2 border-outline-variant text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
                    <ClipboardCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-primary">
                      {isTl ? 'LTO Simulation Mode' : 'LTO Simulation Mode'}
                    </h3>
                    <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                      {isTl
                        ? 'Ginagaya ang totoong LTMS computer exam na may countdown timer, Flag status, at resulta pagkatapos lamang magpasa.'
                        : 'Replicates the official LTMS automated kiosk exam with strict countdown timer, flagged navigator grid, and deferred scoring.'}
                    </p>
                  </div>
                </div>

                <ul className="bg-surface-container-low p-4 rounded-lg space-y-2 text-xs text-on-surface">
                  <li className="flex items-start gap-2">
                    <Timer className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <span className="font-semibold">
                      {examParams.timeLimitMinutes === 0
                        ? isTl
                          ? 'Walang Oras (Opisyal na LTMS CDE Portal)'
                          : 'Untimed (Official LTMS CDE Portal Standard)'
                        : isTl
                        ? `Mahigpit na countdown timer: ${examParams.timeLimitMinutes} minuto`
                        : `Strict countdown timer: ${examParams.timeLimitMinutes} minutes`}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <span>
                      {isTl
                        ? `Passing benchmark: ${examParams.passingPercentage}% (${examParams.passingScore}/${examParams.itemCount})`
                        : `Formal ${examParams.passingPercentage}% passing benchmark (${examParams.passingScore}/${examParams.itemCount} items)`}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <span>
                      {isTl
                        ? 'Question navigator grid na may Flagged status; resulta at paliwanag pagkatapos isumite'
                        : 'Full question navigator grid with Flagged status; rationales revealed upon final submission'}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-3 border-t border-surface-container flex items-center justify-between text-xs">
                <span className="font-semibold text-secondary">
                  {isTl ? 'Inirerekomenda bago ang aktwal na exam' : 'Recommended for exam readiness'}
                </span>
                <span className="font-bold text-primary">
                  {mode === 'simulation'
                    ? isTl
                      ? 'Aktibong Napili'
                      : 'Active Selection'
                    : isTl
                    ? 'Piliin ang Simulation'
                    : 'Select Simulation'}
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* STEP 3: Session Customization */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-primary text-on-primary font-mono text-xs font-bold flex items-center justify-center shrink-0">
              {category === 'add-code' ? '3' : '2'}
            </span>
            <h2 className="font-display font-bold text-base text-primary">
              {isTl ? 'Mga Setting ng Sesyon' : 'Session Customization'}
            </h2>
          </div>

          <div className="bg-surface-container-lowest border border-surface-container-high p-5 sm:p-6 rounded-xl space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Question Pool Selector */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-primary">
                  {isTl ? 'Bilang at Pinagmulan ng Tanong' : 'Question Pool Size'}
                </p>
                <div className="flex flex-col gap-2">
                  {(
                    [
                      {
                        id: 'official',
                        title: isTl
                          ? `Opisyal na Haba (${examParams.officialItems} Tanong)`
                          : `Official LTMS Length (${examParams.officialItems} Items)`,
                        sub: isTl ? 'Buong simulation set' : 'Full realistic length, zero duplicates',
                      },
                      {
                        id: 'core',
                        title: isTl
                          ? `Official PDF Core Set (${corePoolCount} Tanong)`
                          : `Official PDF Core Set (${corePoolCount} Items)`,
                        sub: isTl
                          ? 'Mga eksaktong core questions ng module'
                          : 'Exact curated module questions from your PDF',
                      },
                      {
                        id: 'weak',
                        title: isTl
                          ? `Prioridad sa Maling Sagot (${missedCount} naitala)`
                          : `Missed Items Priority (${missedCount} logged)`,
                        sub: isTl ? 'Uunahin ang mga dating mali' : 'Prioritizes your previously missed items',
                      },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPoolMode(opt.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        poolMode === opt.id
                          ? 'bg-primary-fixed/40 text-primary ring-1 ring-primary'
                          : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold truncate">{opt.title}</p>
                        <p className="text-[11px] opacity-80 truncate">{opt.sub}</p>
                      </div>
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          poolMode === opt.id ? 'text-primary' : 'text-transparent'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Language Selector */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-primary">
                  {isTl ? 'Wika ng Pagsusulit' : 'Exam Language'}
                </p>
                <div className="flex flex-col gap-2">
                  {(
                    [
                      { id: 'en', title: 'English', sub: 'Official LTMS Standard' },
                      { id: 'tl', title: 'Tagalog / Filipino', sub: 'Salin sa Filipino' },
                      { id: 'dual', title: 'Bilingual (EN + TL)', sub: 'English with Tagalog subtitle' },
                    ] as const
                  ).map((langOpt) => (
                    <button
                      key={langOpt.id}
                      type="button"
                      onClick={() => onLanguageChange(langOpt.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        language === langOpt.id
                          ? 'bg-primary-fixed/40 text-primary ring-1 ring-primary'
                          : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-bold">{langOpt.title}</p>
                        <p className="text-[11px] opacity-80">{langOpt.sub}</p>
                      </div>
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          language === langOpt.id ? 'text-primary' : 'text-transparent'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Benchmark Summary */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-primary">
                  {isTl ? 'Pamantayan sa Pagpasa' : 'Official Passing Benchmark'}
                </p>
                <div className="bg-surface-container-low p-4 rounded-lg space-y-3">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-surface-container-lowest p-2.5 rounded-lg border border-surface-container-high">
                      <p className="text-[10px] font-semibold text-on-surface-variant">Pass Score</p>
                      <p className="font-mono font-bold text-sm text-primary tabular-nums mt-0.5">
                        {examParams.passingScore}/{examParams.itemCount}
                      </p>
                    </div>
                    <div className="bg-surface-container-lowest p-2.5 rounded-lg border border-surface-container-high">
                      <p className="text-[10px] font-semibold text-on-surface-variant">Timer</p>
                      <p className="font-mono font-bold text-sm text-primary tabular-nums mt-0.5">
                        {mode === 'study' || examParams.timeLimitMinutes === 0
                          ? 'Untimed'
                          : `${examParams.timeLimitMinutes}m`}
                      </p>
                    </div>
                    <div className="bg-surface-container-lowest p-2.5 rounded-lg border border-surface-container-high">
                      <p className="text-[10px] font-semibold text-on-surface-variant">Max Miss</p>
                      <p className="font-mono font-bold text-sm text-error tabular-nums mt-0.5">
                        {examParams.maxMistakes}
                      </p>
                    </div>
                  </div>
                  <p className="text-[11px] text-on-surface-variant leading-relaxed">
                    {isTl
                      ? 'Maaari kang lumipat sa pagitan ng English at Tagalog anumang oras habang nasa gitna ng pagsusulit nang hindi nawawala ang iyong mga sagot.'
                      : 'You can seamlessly toggle between English and Tagalog mid-exam without losing your answers or countdown timer.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Official PDC / LTO Advisory */}
            <div className="bg-surface-container p-4 rounded-lg flex items-start gap-3">
              <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div className="text-xs text-on-surface-variant leading-relaxed">
                <p className="font-bold text-primary">
                  {isTl ? 'Opisyal na Paalala ng LTO' : 'Official LTO Licensing Advisory'}
                </p>
                <p className="mt-0.5">
                  {category === 'add-code'
                    ? isTl
                      ? 'Sa pagdagdag ng DL Code, kinakailangan ng LTO ang Practical Driving Course (PDC) Certificate mula sa akreditadong driving school para sa bagong uri ng sasakyan.'
                      : 'When adding a new DL Code at an LTO district office, applicants must present an authenticated Practical Driving Course (PDC) Certificate for the target vehicle classification.'
                    : isTl
                    ? 'Ang aktwal na pagsusulit sa LTO ay isinasagawa sa mga opisyal na LTMS Automated Examination Kiosk. Siguraduhing dala ang medical certificate at balidong ID.'
                    : 'Actual licensing examinations are administered inside official LTO District Offices via LTMS Automated Examination Kiosks. Prepare your valid medical certificate and TDC/PDC or CDE certificate.'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Sticky Bottom Launch Bar */}
      <div className="fixed bottom-14 lg:bottom-0 left-0 w-full z-40 bg-surface-container-lowest/95 backdrop-blur-xl border-t border-surface-container-high shadow-[0_-4px_16px_rgba(0,32,70,0.08)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="min-w-0 w-full sm:w-auto text-left">
            <p className="font-display font-bold text-sm text-primary truncate">
              {category === 'add-code'
                ? activeTransition.shortLabel
                : isTl
                ? activeTrack.title.tl
                : activeTrack.title.en}
            </p>
            <p className="text-xs text-on-surface-variant font-mono tabular-nums truncate">
              {mode === 'simulation' ? 'LTO Simulation Mode' : 'Study Mode'} ·{' '}
              {examParams.itemCount} Items ·{' '}
              {mode === 'simulation' && examParams.timeLimitMinutes > 0
                ? `${examParams.timeLimitMinutes} Mins`
                : 'Untimed'}{' '}
              · {examParams.passingPercentage}% Pass
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end shrink-0">
            <button
              type="button"
              onClick={onBack}
              className="hidden md:inline-flex px-4 py-2.5 rounded-lg text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              {isTl ? 'Kanselahin' : 'Cancel'}
            </button>
            <button
              type="button"
              onClick={handleLaunch}
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-primary text-on-primary font-display font-bold text-sm hover:bg-primary-container transition-colors inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer whitespace-nowrap"
            >
              <span>{isTl ? 'Simulan ang Exam' : 'Launch Exam Session'}</span>
              <Play className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
