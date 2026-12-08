import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Compass,
  Flame,
  Gauge,
  Layers,
  Lock,
  Scale,
  ShieldCheck,
  Signpost,
  Trophy,
} from 'lucide-react';
import type { ExamSessionResult, LanguageMode } from '../types';
import { LTO_QUESTIONS } from '../data/questions';

interface AchievementsProps {
  history: ExamSessionResult[];
  language: LanguageMode;
}

interface ComputedBadge {
  id: string;
  titleEn: string;
  titleTl: string;
  descEn: string;
  descTl: string;
  icon: React.ComponentType<{ className?: string }>;
  unlocked: boolean;
  progressCurrent: number;
  progressTarget: number;
  progressLabel: string;
  accent: 'gold' | 'teal' | 'navy';
}

export function Achievements({ history, language }: AchievementsProps) {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const isTl = language === 'tl';

  const badges = useMemo<ComputedBadge[]>(() => {
    const questionMap = new Map(LTO_QUESTIONS.map((q) => [q.id, q]));

    let signsTotal = 0;
    let signsCorrect = 0;
    let lawsTotal = 0;
    let lawsCorrect = 0;
    let hasPerfectScore = false;
    let hasPassedSimulation = false;
    let hasFastAccuratePass = false;
    const passedCategories = new Set<string>();

    history.forEach((session) => {
      if (session.totalItems > 0 && session.scorePercent === 100) {
        hasPerfectScore = true;
      }
      if (session.mode === 'simulation' && session.passed) {
        hasPassedSimulation = true;
      }
      if (session.passed) {
        passedCategories.add(session.category);
      }
      const avgSec =
        session.totalItems > 0
          ? session.durationSeconds / session.totalItems
          : 999;
      if (
        session.passed &&
        session.scorePercent >= 80 &&
        session.totalItems >= 5 &&
        avgSec <= 25
      ) {
        hasFastAccuratePass = true;
      }

      session.questionIds.forEach((qid) => {
        const q = questionMap.get(qid);
        if (!q) return;
        const isCorrect = session.answers[qid] === q.correctOptionId;
        if (q.domain === 'signs') {
          signsTotal += 1;
          if (isCorrect) signsCorrect += 1;
        } else if (q.domain === 'laws-fines') {
          lawsTotal += 1;
          if (isCorrect) lawsCorrect += 1;
        }
      });
    });

    const signsAccuracy =
      signsTotal > 0 ? Math.round((signsCorrect / signsTotal) * 100) : 0;
    const lawsAccuracy =
      lawsTotal > 0 ? Math.round((lawsCorrect / lawsTotal) * 100) : 0;

    const totalSessions = history.length;

    return [
      {
        id: 'first-mile',
        titleEn: 'First Mile Completed',
        titleTl: 'Unang Hakbang',
        descEn: 'Complete your first LTO practice or mock examination session.',
        descTl: 'Kumpletuhin ang iyong unang pagsusulit o practice drill sa LTO.',
        icon: Compass,
        unlocked: totalSessions >= 1,
        progressCurrent: Math.min(1, totalSessions),
        progressTarget: 1,
        progressLabel: `${Math.min(1, totalSessions)} / 1 session`,
        accent: 'navy',
      },
      {
        id: 'perfect-score',
        titleEn: 'Perfect Score',
        titleTl: 'Perpektong Iskor',
        descEn: 'Achieve 100% accuracy with zero mistakes in any exam session.',
        descTl: 'Makakuha ng 100% marka nang walang mali sa anumang pagsusulit.',
        icon: Trophy,
        unlocked: hasPerfectScore,
        progressCurrent: hasPerfectScore ? 1 : 0,
        progressTarget: 1,
        progressLabel: hasPerfectScore
          ? isTl
            ? 'Nakamit (100%)'
            : 'Achieved (100%)'
          : isTl
          ? 'Target: 100% iskor'
          : 'Target: 100% score',
        accent: 'gold',
      },
      {
        id: 'consistent-reviewer',
        titleEn: 'Consistent Reviewer',
        titleTl: 'Masipag na Reviewer',
        descEn: 'Complete at least 5 practice or simulation exam sessions.',
        descTl: 'Kumpletuhin ang hindi bababa sa 5 sesyon ng pagsusulit.',
        icon: Flame,
        unlocked: totalSessions >= 5,
        progressCurrent: Math.min(5, totalSessions),
        progressTarget: 5,
        progressLabel: `${Math.min(5, totalSessions)} / 5 ${isTl ? 'sesyon' : 'sessions'}`,
        accent: 'gold',
      },
      {
        id: 'road-sign-expert',
        titleEn: 'Road Sign Expert',
        titleTl: 'Dalubhasa sa Senyas',
        descEn: 'Reach ≥ 85% accuracy across at least 8 answered road sign items.',
        descTl: 'Makakuha ng ≥ 85% katumpakan sa hindi bababa sa 8 tanong sa senyas trapiko.',
        icon: Signpost,
        unlocked: signsTotal >= 8 && signsAccuracy >= 85,
        progressCurrent: Math.min(8, signsTotal),
        progressTarget: 8,
        progressLabel:
          signsTotal > 0
            ? `${signsAccuracy}% (${Math.min(8, signsTotal)}/8 items)`
            : '0/8 items',
        accent: 'teal',
      },
      {
        id: 'ltms-kiosk-ready',
        titleEn: 'LTMS Kiosk Ready',
        titleTl: 'Handa sa LTMS Kiosk',
        descEn: 'Pass an exam under strict LTO Simulation Mode conditions.',
        descTl: 'Makapasa sa isang pagsusulit gamit ang LTO Simulation Mode.',
        icon: ShieldCheck,
        unlocked: hasPassedSimulation,
        progressCurrent: hasPassedSimulation ? 1 : 0,
        progressTarget: 1,
        progressLabel: hasPassedSimulation
          ? isTl
            ? 'Pasado'
            : 'Passed'
          : isTl
          ? '0 / 1 simulation'
          : '0 / 1 simulation',
        accent: 'teal',
      },
      {
        id: 'traffic-law-scholar',
        titleEn: 'Traffic Law Scholar',
        titleTl: 'Pantas sa Batas-Trapiko',
        descEn: 'Reach ≥ 85% accuracy across at least 10 Philippine traffic law items.',
        descTl: 'Makakuha ng ≥ 85% katumpakan sa hindi bababa sa 10 tanong sa batas-trapiko.',
        icon: Scale,
        unlocked: lawsTotal >= 10 && lawsAccuracy >= 85,
        progressCurrent: Math.min(10, lawsTotal),
        progressTarget: 10,
        progressLabel:
          lawsTotal > 0
            ? `${lawsAccuracy}% (${Math.min(10, lawsTotal)}/10 items)`
            : '0/10 items',
        accent: 'navy',
      },
      {
        id: 'multi-code-master',
        titleEn: 'Multi-Code Master',
        titleTl: 'Multi-Code Master',
        descEn: 'Pass examinations across 3 or more distinct LTO licensing modules.',
        descTl: 'Makapasa sa 3 o higit pang magkakaibang kategorya ng LTO exam.',
        icon: Layers,
        unlocked: passedCategories.size >= 3,
        progressCurrent: Math.min(3, passedCategories.size),
        progressTarget: 3,
        progressLabel: `${Math.min(3, passedCategories.size)} / 3 ${isTl ? 'kategorya' : 'modules'}`,
        accent: 'navy',
      },
      {
        id: 'sharp-navigator',
        titleEn: 'Sharp Navigator',
        titleTl: 'Mabilis at Tumpak',
        descEn: 'Pass a 5+ item exam with ≥ 80% accuracy averaging ≤ 25s per question.',
        descTl: 'Makapasa (≥ 80%) sa exam na may 5+ tanong sa bilis na ≤ 25s bawat tanong.',
        icon: Gauge,
        unlocked: hasFastAccuratePass,
        progressCurrent: hasFastAccuratePass ? 1 : 0,
        progressTarget: 1,
        progressLabel: hasFastAccuratePass
          ? isTl
            ? 'Nakamit'
            : 'Unlocked'
          : '≤ 25s/q · ≥ 80%',
        accent: 'gold',
      },
    ];
  }, [history, isTl]);

  const unlockedCount = useMemo(
    () => badges.filter((b) => b.unlocked).length,
    [badges]
  );

  const visibleBadges = useMemo(() => {
    if (filter === 'unlocked') return badges.filter((b) => b.unlocked);
    if (filter === 'locked') return badges.filter((b) => !b.unlocked);
    return badges;
  }, [badges, filter]);

  const getIconStyles = (badge: ComputedBadge) => {
    if (!badge.unlocked) {
      return 'bg-surface-container text-on-surface-variant';
    }
    if (badge.accent === 'gold') {
      return 'bg-secondary-container/30 text-secondary';
    }
    if (badge.accent === 'teal') {
      return 'bg-tertiary-fixed/50 text-tertiary';
    }
    return 'bg-primary text-on-primary';
  };

  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 pb-10">
      <div className="bg-surface-container-lowest rounded-xl border border-surface-container-high shadow-xs p-5 sm:p-6 space-y-5">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-surface-container">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-secondary">
              <Award className="w-4 h-4 shrink-0" />
              <span>
                {isTl ? 'Mga Nakamit na Badge sa Pag-aaral' : 'Driver Mastery Milestones'}
              </span>
            </div>
            <h2 className="font-display font-bold text-xl text-primary tracking-tight">
              {isTl ? 'Mga Achievement at Badge' : 'Achievements & Competency Badges'}
            </h2>
            <p className="text-xs text-on-surface-variant">
              {isTl
                ? 'Awtomatikong naitatala sa iyong local storage habang kumukuha ka ng mga LTO reviewer exams.'
                : 'Earned automatically from your verified exam sessions stored locally on this device.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <div className="px-3 py-1.5 rounded-lg bg-surface-container-low text-xs font-mono font-bold text-primary tabular-nums">
              {unlockedCount} / {badges.length}{' '}
              <span className="font-sans font-semibold text-on-surface-variant">
                {isTl ? 'Nakamit' : 'Unlocked'}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Filter achievement badges"
              className="inline-flex items-center gap-1 bg-surface-container p-1 rounded-lg"
            >
              {(
                [
                  { id: 'all', en: 'All', tl: 'Lahat' },
                  { id: 'unlocked', en: 'Earned', tl: 'Nakamit' },
                  { id: 'locked', en: 'In Progress', tl: 'Susunod' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    filter === tab.id
                      ? 'bg-primary text-on-primary shadow-xs'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {isTl ? tab.tl : tab.en}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Badges Grid */}
        {visibleBadges.length === 0 ? (
          <div className="py-8 text-center space-y-1.5">
            <p className="font-display font-bold text-sm text-primary">
              {filter === 'unlocked'
                ? isTl
                  ? 'Wala pang nakamit na badge — simulan ang iyong unang exam!'
                  : 'No badges earned yet — complete your first exam to unlock milestones.'
                : isTl
                ? 'Nakamit mo na ang lahat ng badge!'
                : 'You have unlocked every achievement badge!'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleBadges.map((badge) => {
              const Icon = badge.icon;
              const pct = Math.min(
                100,
                Math.round((badge.progressCurrent / badge.progressTarget) * 100)
              );

              return (
                <article
                  key={badge.id}
                  className={`rounded-xl p-4 border flex flex-col justify-between gap-3.5 transition-colors ${
                    badge.unlocked
                      ? 'bg-surface-container-lowest border-primary/25 shadow-xs'
                      : 'bg-surface-container-low/60 border-surface-container-high'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${getIconStyles(
                          badge
                        )}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      {badge.unlocked ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-tertiary">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isTl ? 'Nakamit' : 'Earned'}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-on-surface-variant">
                          <Lock className="w-3 h-3" />
                          <span>{isTl ? 'Naka-lock' : 'Locked'}</span>
                        </span>
                      )}
                    </div>

                    <div>
                      <h3
                        className={`font-display font-bold text-sm leading-snug ${
                          badge.unlocked ? 'text-primary' : 'text-on-surface'
                        }`}
                      >
                        {isTl ? badge.titleTl : badge.titleEn}
                      </h3>
                      <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                        {isTl ? badge.descTl : badge.descEn}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-surface-container">
                    <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                      <span className="text-on-surface-variant truncate">
                        {badge.progressLabel}
                      </span>
                      <span
                        className={`font-bold ${
                          badge.unlocked ? 'text-tertiary' : 'text-primary'
                        }`}
                      >
                        {badge.unlocked ? '100%' : `${pct}%`}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-surface-container overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          badge.unlocked
                            ? badge.accent === 'gold'
                              ? 'bg-secondary-container'
                              : 'bg-tertiary'
                            : 'bg-primary/40'
                        }`}
                        style={{ width: `${badge.unlocked ? 100 : pct}%` }}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
