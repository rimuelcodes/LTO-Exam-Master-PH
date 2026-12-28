import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Download,
  Eye,
  EyeOff,
  Play,
  Scale,
  Search,
  Signpost,
} from 'lucide-react';
import type { ExamCategory, LanguageMode, RoadSignCatalogItem } from '../types';
import {
  OFFICIAL_EXAM_REFERENCE_TABLE,
  ROAD_SIGNS_CATALOG,
  TRAFFIC_LAWS_CHEATSHEET,
} from '../data/examCatalog';
import { RoadSignVisual } from './RoadSignSvg';

interface StudyGuideViewProps {
  language: LanguageMode;
  onStartSignsDrill: () => void;
  onLaunchCoreModule: (category: ExamCategory) => void;
  onOpenConfig: () => void;
}

const DL_CODE_MATRIX = [
  {
    code: 'A',
    vehicles: 'Motorcycles (2-wheeled)',
    notes: 'Requires RA 10054 ICC helmet; 400cc+ required on expressways.',
  },
  {
    code: 'A1',
    vehicles: 'Tricycles & 3-wheeled motorcycles',
    notes: 'Prohibited on limited-access expressways and national highways unless authorized.',
  },
  {
    code: 'B',
    vehicles: 'Passenger cars up to 8 seats (<= 5,000 kg GVW)',
    notes: 'Covers private sedans, hatchbacks, and compact crossovers.',
  },
  {
    code: 'B1',
    vehicles: 'Passenger vans / SUVs / jeepneys (9+ seats, <= 5,000 kg GVW)',
    notes: 'Requires Professional DL if operated as a Public Utility Vehicle (PUV).',
  },
  {
    code: 'B2',
    vehicles: 'Light commercial utility vehicles / pickups (<= 3,500 kg GVW)',
    notes: 'Goods transport vehicles within light-duty weight class.',
  },
  {
    code: 'C',
    vehicles: 'Heavy rigid cargo trucks (> 3,500 kg GVW)',
    notes: 'Requires Professional DL, air-brake knowledge, and RA 8794 load limits.',
  },
  {
    code: 'D',
    vehicles: 'Passenger buses (> 5,000 kg GVW, > 8 seats)',
    notes: 'Strict 0.00% BAC zero-tolerance rule and mandatory railroad full stops.',
  },
  {
    code: 'BE / CE',
    vehicles: 'Articulated vehicles & heavy tractor-trailers (> 750 kg / > 3,500 kg)',
    notes: 'Covers jackknifing prevention, wide off-tracking turns, and fifth-wheel coupling.',
  },
];

export function StudyGuideView({
  language,
  onStartSignsDrill,
  onLaunchCoreModule,
  onOpenConfig,
}: StudyGuideViewProps) {
  const [activeTab, setActiveTab] = useState<'signs' | 'laws'>('signs');
  const [signGroup, setSignGroup] = useState<
    'all' | RoadSignCatalogItem['group']
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [flashcardQuizMode, setFlashcardQuizMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const isTl = language === 'tl';
  const isDual = language === 'dual';

  const filteredSigns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ROAD_SIGNS_CATALOG.filter((item) => {
      if (signGroup !== 'all' && item.group !== signGroup) return false;
      if (!q) return true;
      return (
        item.name.en.toLowerCase().includes(q) ||
        item.name.tl.toLowerCase().includes(q) ||
        item.dpwhCode.toLowerCase().includes(q) ||
        item.meaning.en.toLowerCase().includes(q)
      );
    });
  }, [signGroup, searchQuery]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const groupLabels: Record<
    RoadSignCatalogItem['group'],
    { en: string; tl: string }
  > = {
    regulatory: { en: 'Regulatory', tl: 'Regulatory (Batas)' },
    warning: { en: 'Warning', tl: 'Babala (Warning)' },
    informative: { en: 'Informative', tl: 'Impormatibo' },
    markings: { en: 'Lines & Right-of-Way', tl: 'Guhit at Interseksyon' },
  };

  return (
    <div className="flex flex-col w-full pb-20">
      {/* Header Banner */}
      <section className="w-full bg-surface-container-low border-b border-surface-container-high pt-7 pb-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold text-secondary">
              {isTl
                ? 'Opisyal na Sanggunian ng Filipino Driver’s Manual'
                : 'Filipino Driver’s Manual Reference Hub'}
            </p>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-primary tracking-tight">
              {isTl
                ? 'Mga Senyas Trapiko at Batas sa Kalsada ng Pilipinas'
                : 'Philippine Road Signs & Traffic Laws Study Guide'}
            </h1>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {isTl
                ? 'Kabisaduhin ang mga opisyal na senyas ng DPWH/LTO gamit ang flashcards, at alamin ang mga pangunahing Republic Act bago kumuha ng pagsusulit.'
                : 'Master official DPWH/LTO regulatory, warning, and informative signs with interactive flashcards, plus high-yield Republic Act summaries and DL Code classifications.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onStartSignsDrill}
              className="px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-display font-bold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4" />
              <span>
                {isTl ? 'Simulan ang Signs Drill (15)' : 'Start Road Signs Drill (15)'}
              </span>
            </button>
            <a
              href="/assets/aistudio/LTO_Drivers_License_Reviewer_Question_Bank_39092bfa.pdf"
              download="LTO_Drivers_License_Reviewer_Question_Bank.pdf"
              className="px-4 py-2.5 rounded-lg bg-surface-container-lowest border border-surface-container-high hover:bg-surface-container text-primary font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4 text-secondary" />
              <span>{isTl ? 'PDF Question Bank' : 'Download PDF Bank'}</span>
            </a>
            <button
              type="button"
              onClick={onOpenConfig}
              className="px-4 py-2.5 rounded-lg bg-surface-container-lowest border border-surface-container-high hover:bg-surface-container text-primary font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              {isTl ? 'Full Mock Exam' : 'Configure Mock Exam'}
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-6 space-y-6">
        {/* Primary Module Tabs */}
        <div
          role="tablist"
          aria-label="Study Guide Sections"
          className="inline-flex bg-surface-container p-1 rounded-xl"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'signs'}
            onClick={() => setActiveTab('signs')}
            className={`px-4 py-2 rounded-lg text-sm font-display font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'signs'
                ? 'bg-primary text-on-primary shadow-xs'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <Signpost className="w-4 h-4" />
            <span>
              {isTl
                ? `Mga Senyas Trapiko (${ROAD_SIGNS_CATALOG.length})`
                : `Road Signs & Diagrams (${ROAD_SIGNS_CATALOG.length})`}
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'laws'}
            onClick={() => setActiveTab('laws')}
            className={`px-4 py-2 rounded-lg text-sm font-display font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'laws'
                ? 'bg-primary text-on-primary shadow-xs'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>
              {isTl ? 'Mga Batas at DL Codes' : 'Traffic Laws & DL Codes'}
            </span>
          </button>
        </div>

        {/* TAB 1: Philippine Road Signs Flashcards */}
        {activeTab === 'signs' && (
          <div className="space-y-5">
            {/* Filter + Search + Flashcard Mode Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-surface-container-lowest border border-surface-container-high p-3.5 rounded-xl">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    {
                      id: 'all',
                      en: `All (${ROAD_SIGNS_CATALOG.length})`,
                      tl: `Lahat (${ROAD_SIGNS_CATALOG.length})`,
                    },
                    { id: 'regulatory', en: 'Regulatory', tl: 'Regulatory' },
                    { id: 'warning', en: 'Warning', tl: 'Warning' },
                    { id: 'informative', en: 'Informative', tl: 'Informative' },
                    { id: 'markings', en: 'Lines & Scenarios', tl: 'Guhit at Sitwasyon' },
                  ] as const
                ).map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSignGroup(g.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      signGroup === g.id
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-low text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {isTl ? g.tl : g.en}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 sm:w-56">
                  <Search className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isTl ? 'Maghanap ng senyas o code...' : 'Search sign or DPWH code...'
                    }
                    className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-surface-container-low border border-surface-container-high text-xs text-primary placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setFlashcardQuizMode((v) => !v);
                    setRevealedIds({});
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    flashcardQuizMode
                      ? 'bg-secondary-container text-on-secondary-fixed'
                      : 'bg-surface-container text-primary hover:bg-surface-container-high'
                  }`}
                >
                  {flashcardQuizMode ? (
                    <EyeOff className="w-3.5 h-3.5" />
                  ) : (
                    <Eye className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {flashcardQuizMode
                      ? isTl
                        ? 'Flashcard Quiz: ON'
                        : 'Self-Test Mode: ON'
                      : isTl
                      ? 'Self-Test Flashcards'
                      : 'Self-Test Flashcards'}
                  </span>
                </button>
              </div>
            </div>

            {/* Road Sign Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredSigns.map((sign) => {
                const isHidden = flashcardQuizMode && !revealedIds[sign.id];
                const grp = groupLabels[sign.group];

                return (
                  <article
                    key={sign.id}
                    className="bg-surface-container-lowest border border-surface-container-high rounded-xl p-5 flex flex-col justify-between gap-4 shadow-xs"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-bold text-primary">
                          DPWH {sign.dpwhCode}
                        </span>
                        <span className="font-semibold text-on-surface-variant">
                          {isTl ? grp.tl : grp.en}
                        </span>
                      </div>

                      <div className="p-4 rounded-xl bg-surface-container-low flex items-center justify-center">
                        <RoadSignVisual
                          visualId={sign.id}
                          className="w-28 h-28"
                        />
                      </div>

                      {isHidden ? (
                        <div className="text-center py-3 space-y-2">
                          <p className="text-xs text-on-surface-variant">
                            {isTl
                              ? 'Subukang alalahanin ang kahulugan ng senyas na ito.'
                              : 'Recall this sign’s name and rule before revealing.'}
                          </p>
                          <button
                            type="button"
                            onClick={() => toggleReveal(sign.id)}
                            className="px-3.5 py-1.5 rounded-lg bg-primary text-on-primary text-xs font-bold cursor-pointer"
                          >
                            {isTl ? 'Ipakita ang Kahulugan' : 'Reveal Meaning'}
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          <h2 className="font-display font-bold text-base text-primary leading-snug">
                            {isTl ? sign.name.tl : sign.name.en}
                          </h2>
                          {isDual && (
                            <p className="text-xs italic text-on-surface-variant">
                              {sign.name.tl}
                            </p>
                          )}
                          <p className="text-xs text-on-surface leading-relaxed">
                            {isTl ? sign.meaning.tl : sign.meaning.en}
                          </p>
                        </div>
                      )}
                    </div>

                    {!isHidden && (
                      <div className="pt-3 border-t border-surface-container flex items-center justify-between gap-2 text-[11px]">
                        <span className="font-semibold text-secondary">
                          {isTl ? sign.penaltyNote.tl : sign.penaltyNote.en}
                        </span>
                        {flashcardQuizMode && (
                          <button
                            type="button"
                            onClick={() => toggleReveal(sign.id)}
                            className="text-primary font-bold hover:underline cursor-pointer shrink-0"
                          >
                            Hide
                          </button>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: Official Exam Passing Table, Traffic Laws & DL Code Matrix */}
        {activeTab === 'laws' && (
          <div className="space-y-8">
            {/* Official Exam Passing & Timing Reference Table (from PDF Page 1) */}
            <section className="bg-surface-container-lowest border border-surface-container-high rounded-xl overflow-hidden shadow-xs">
              <div className="p-5 border-b border-surface-container flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-display font-bold text-lg text-primary">
                    {isTl
                      ? 'Opisyal na Talaan ng Passing Score at Oras ng LTO Exam'
                      : 'Official LTO Exam Passing & Timing Reference Table'}
                  </h2>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {isTl
                      ? 'Kumpletong gabay sa bilang ng tanong, oras, at passing score para sa 5 LTO exam modules.'
                      : 'Official item counts, time limits, passing thresholds, and 33 curated PDF Core Questions across all 5 LTO modules.'}
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-secondary whitespace-nowrap">
                  33 Core PDF Items
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-surface-container-low text-primary font-display">
                    <tr>
                      <th className="py-3 px-4 font-bold">Exam Case / Module</th>
                      <th className="py-3 px-4 font-bold whitespace-nowrap">Official LTO Items</th>
                      <th className="py-3 px-4 font-bold whitespace-nowrap">Time Limit</th>
                      <th className="py-3 px-4 font-bold whitespace-nowrap">Passing Score</th>
                      <th className="py-3 px-4 font-bold">Questions Included</th>
                      <th className="py-3 px-4 font-bold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container">
                    {OFFICIAL_EXAM_REFERENCE_TABLE.map((row) => (
                      <tr key={row.category} className="hover:bg-surface-container-low/50">
                        <td className="py-3 px-4 font-bold text-primary">
                          {row.moduleLabel}
                        </td>
                        <td className="py-3 px-4 text-on-surface whitespace-nowrap">
                          {row.officialItems}
                        </td>
                        <td className="py-3 px-4 font-mono font-semibold text-primary whitespace-nowrap tabular-nums">
                          {row.timeLimit}
                        </td>
                        <td className="py-3 px-4 font-mono font-bold text-tertiary whitespace-nowrap tabular-nums">
                          {row.passingScore}
                        </td>
                        <td className="py-3 px-4 text-on-surface-variant">
                          {row.coreQuestions}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onLaunchCoreModule(row.category)}
                            className="px-3 py-1.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            <Play className="w-3 h-3" />
                            <span>{isTl ? 'Sanayin' : 'Drill Core'}</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-secondary" />
                <h2 className="font-display font-bold text-xl text-primary">
                  {isTl
                    ? 'Mga Pangunahing Batas-Trapiko sa Pilipinas'
                    : 'Core Philippine Traffic Laws Cheatsheet'}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {TRAFFIC_LAWS_CHEATSHEET.map((law) => (
                  <article
                    key={law.code}
                    className="bg-surface-container-lowest border border-surface-container-high rounded-xl p-5 space-y-2.5 shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-xs text-secondary">
                        {law.code}
                      </span>
                      <Scale className="w-4 h-4 text-primary/60" />
                    </div>
                    <h3 className="font-display font-bold text-base text-primary">
                      {isTl ? law.title.tl : law.title.en}
                    </h3>
                    <p className="text-xs text-on-surface leading-relaxed">
                      {isTl ? law.summary.tl : law.summary.en}
                    </p>
                    {isDual && (
                      <p className="text-[11px] text-on-surface-variant italic leading-relaxed">
                        {law.summary.tl}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>

            {/* Official LTO Driver's License Code Reference Table */}
            <section className="bg-surface-container-lowest border border-surface-container-high rounded-xl overflow-hidden shadow-xs">
              <div className="p-5 border-b border-surface-container">
                <h2 className="font-display font-bold text-lg text-primary">
                  {isTl
                    ? 'Talaan ng Opisyal na LTO Driver’s License (DL) Codes'
                    : 'Official LTO Driver’s License (DL) Code Matrix'}
                </h2>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  {isTl
                    ? 'Pinalitan ng LTMS ang lumang Restriction Codes (1–8) ng bagong DL Codes (A hanggang CE).'
                    : 'Current LTMS vehicle classification codes replacing legacy Restriction Codes 1–8.'}
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-surface-container-low text-primary font-display">
                    <tr>
                      <th className="py-3 px-4 font-bold whitespace-nowrap">DL Code</th>
                      <th className="py-3 px-4 font-bold">Authorized Vehicles</th>
                      <th className="py-3 px-4 font-bold">Key Exam &amp; Legal Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container">
                    {DL_CODE_MATRIX.map((row) => (
                      <tr key={row.code} className="hover:bg-surface-container-low/50">
                        <td className="py-3 px-4 font-mono font-bold text-primary whitespace-nowrap">
                          Code {row.code}
                        </td>
                        <td className="py-3 px-4 font-semibold text-on-surface">
                          {row.vehicles}
                        </td>
                        <td className="py-3 px-4 text-on-surface-variant">
                          {row.notes}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
