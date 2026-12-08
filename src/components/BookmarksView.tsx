import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  Play,
  Scale,
  Trash2,
} from 'lucide-react';
import type { LanguageMode, Question } from '../types';
import { getQuestionById } from '../data/questions';
import { RoadSignVisual } from './RoadSignSvg';

interface BookmarksViewProps {
  language: LanguageMode;
  bookmarkedIds: string[];
  onRemoveBookmark: (questionId: string) => void;
  onPracticeBookmarks: () => void;
  onOpenConfig: () => void;
}

export function BookmarksView({
  language,
  bookmarkedIds,
  onRemoveBookmark,
  onPracticeBookmarks,
  onOpenConfig,
}: BookmarksViewProps) {
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const isTl = language === 'tl';
  const isDual = language === 'dual';

  const savedQuestions = useMemo(() => {
    return bookmarkedIds
      .map((id) => getQuestionById(id))
      .filter((q): q is Question => Boolean(q));
  }, [bookmarkedIds]);

  const toggleReveal = (id: string) => {
    setRevealedAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex flex-col w-full pb-20">
      <section className="w-full bg-surface-container-low border-b border-surface-container-high pt-7 pb-8 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-secondary">
              {isTl ? 'Personal na Listahan ng Pag-aaral' : 'Personal Study Vault'}
            </p>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-primary tracking-tight">
              {isTl ? 'Mga Naka-save na Tanong' : 'Bookmarked Questions'}{' '}
              <span className="font-mono text-xl text-on-surface-variant tabular-nums">
                ({savedQuestions.length})
              </span>
            </h1>
            <p className="text-sm text-on-surface-variant">
              {isTl
                ? 'Balikan ang mahihirap na batas-trapiko at senyas na iyong minarkahan mula sa mga nakaraang exam.'
                : 'Revisit challenging Philippine traffic law items and road signs saved during your study sessions.'}
            </p>
          </div>

          {savedQuestions.length > 0 && (
            <button
              type="button"
              onClick={onPracticeBookmarks}
              className="px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-display font-bold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <Play className="w-4 h-4" />
              <span>
                {isTl
                  ? `Sanayin Lahat (${savedQuestions.length})`
                  : `Practice Saved (${savedQuestions.length})`}
              </span>
            </button>
          )}
        </div>
      </section>

      <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 pt-7">
        {savedQuestions.length === 0 ? (
          <div className="bg-surface-container-lowest border border-surface-container-high rounded-2xl p-10 text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-surface-container text-primary flex items-center justify-center mx-auto">
              <Bookmark className="w-6 h-6" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h2 className="font-display font-bold text-lg text-primary">
                {isTl ? 'Wala pang naka-bookmark na tanong' : 'No bookmarked questions yet'}
              </h2>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {isTl
                  ? 'I-click ang bookmark icon habang nasa Study Mode, Simulation Mode, o Results Review upang i-save ang mga tanong dito.'
                  : 'Click the bookmark button during any mock exam or results review to build a focused revision queue here.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenConfig}
              className="px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-display font-bold text-sm transition-colors cursor-pointer"
            >
              {isTl ? 'Magsimula ng Reviewer' : 'Start a Practice Session'}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {savedQuestions.map((q) => {
              const isRevealed = Boolean(revealedAnswers[q.id]);
              const correctOpt = q.options.find((o) => o.id === q.correctOptionId);

              return (
                <article
                  key={q.id}
                  className="bg-surface-container-lowest border border-surface-container-high rounded-xl p-5 sm:p-6 space-y-4 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-surface-container">
                    <span className="text-xs font-bold text-primary inline-flex flex-wrap items-center gap-1.5">
                      {q.codeLabel && (
                        <span className="px-1.5 py-0.5 rounded bg-primary text-on-primary font-mono text-[10px] font-bold">
                          {q.codeLabel}
                        </span>
                      )}
                      <Scale className="w-3.5 h-3.5 text-secondary shrink-0" />
                      <span>{q.lawCitation}</span>
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleReveal(q.id)}
                        className="px-3 py-1 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {isRevealed ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {isRevealed
                            ? isTl
                              ? 'Itago ang Sagot'
                              : 'Hide Answer'
                            : isTl
                            ? 'Ipakita ang Sagot'
                            : 'Reveal Answer'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemoveBookmark(q.id)}
                        aria-label="Remove from bookmarks"
                        className="p-1.5 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/30 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start gap-5">
                    {q.visualId && (
                      <div className="w-full sm:w-28 shrink-0 p-3 rounded-xl bg-surface-container-low flex items-center justify-center">
                        <RoadSignVisual visualId={q.visualId} className="w-22 h-22" />
                      </div>
                    )}

                    <div className="flex-1 min-w-0 space-y-3">
                      <div className="space-y-1">
                        <h2 className="font-display font-bold text-base text-primary leading-snug">
                          {isTl ? q.prompt.tl : q.prompt.en}
                        </h2>
                        {isDual && (
                          <p className="text-xs italic text-on-surface-variant">
                            “{q.prompt.tl}”
                          </p>
                        )}
                      </div>

                      {isRevealed && (
                        <div className="space-y-2.5 pt-1">
                          <div className="p-3.5 rounded-lg bg-tertiary-fixed/25 border border-tertiary/30 flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                            <p className="text-xs font-bold text-on-surface">
                              {correctOpt
                                ? `${correctOpt.id}. ${isTl ? correctOpt.tl : correctOpt.en}`
                                : q.correctOptionId}
                            </p>
                          </div>

                          <div className="p-4 rounded-lg bg-primary-fixed/25 border border-primary/15 space-y-1.5">
                            <p className="text-xs text-on-primary-fixed leading-relaxed">
                              {isTl ? q.explanation.tl : q.explanation.en}
                            </p>
                            <p className="text-xs font-semibold text-primary flex items-start gap-1.5">
                              <Lightbulb className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                              <span>
                                {isTl ? 'Tandaan: ' : 'Rule of Thumb: '}
                                {isTl ? q.ruleOfThumb.tl : q.ruleOfThumb.en}
                              </span>
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
