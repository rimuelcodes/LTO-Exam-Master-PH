import type { ExamCategory, ExamConfig, Question } from '../types';
import { PDF_CORE_QUESTIONS } from './pdfQuestionBank';
import { LTO_QUESTIONS_PART_1 } from './questionsPart1';
import { LTO_QUESTIONS_PART_2 } from './questionsPart2';
import { LTO_QUESTIONS_PART_3 } from './questionsPart3';
import { LTO_QUESTIONS_PART_4 } from './questionsPart4';
import { LTO_QUESTIONS_PART_5 } from './questionsPart5';

/**
 * Unified, easily expandable LTO Bilingual Question Bank (151 unique items):
 * - 33 Official PDF Core Questions (TDC-01..08, NPRO-01..08, ADD-01..06, PRO-01..06, CDE-01..05)
 * - 118 Supplementary Verified LTMS Questions (visual road signs, hill parking, quiet zones, licensing, sobriety & traffic laws)
 */
export const LTO_QUESTIONS: Question[] = [
  ...PDF_CORE_QUESTIONS,
  ...LTO_QUESTIONS_PART_1,
  ...LTO_QUESTIONS_PART_2,
  ...LTO_QUESTIONS_PART_3,
  ...LTO_QUESTIONS_PART_4,
  ...LTO_QUESTIONS_PART_5,
];

export function getQuestionById(id: string): Question | undefined {
  return LTO_QUESTIONS.find((q) => q.id === id);
}

/**
 * Returns the exact official PDF Core Questions belonging to a given exam module.
 */
export function getPdfCoreQuestionsForCategory(
  category: ExamCategory
): Question[] {
  if (category === 'tdc') {
    return PDF_CORE_QUESTIONS.filter((q) => q.codeLabel?.startsWith('TDC-'));
  }
  if (category === 'non-prof') {
    return PDF_CORE_QUESTIONS.filter((q) => q.codeLabel?.startsWith('NPRO-'));
  }
  if (category === 'add-code') {
    return PDF_CORE_QUESTIONS.filter((q) => q.codeLabel?.startsWith('ADD-'));
  }
  if (category === 'prof') {
    return PDF_CORE_QUESTIONS.filter((q) => q.codeLabel?.startsWith('PRO-'));
  }
  if (category === 'cde') {
    return PDF_CORE_QUESTIONS.filter((q) => q.codeLabel?.startsWith('CDE-'));
  }
  return PDF_CORE_QUESTIONS.filter((q) => q.categories.includes('signs'));
}

/**
 * Deterministic-safe Fisher-Yates shuffle
 */
function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Builds a duplicate-free, fully randomized question deck tailored to the selected ExamConfig.
 * Every exam case (TDC, Non-Prof, Prof, Add DL Code, CDE Renewal, Signs Drill, Core Set,
 * Weak Area Drill, Quick 10, Bookmarks, and Retakes) is shuffled with Fisher-Yates so
 * questions appear in random order just like the real LTO LTMS examination.
 */
export function buildExamDeck(
  config: ExamConfig,
  missedQuestionIds: string[] = []
): Question[] {
  if (config.customQuestionIds && config.customQuestionIds.length > 0) {
    const customQuestions = config.customQuestionIds
      .map((id) => getQuestionById(id))
      .filter((q): q is Question => Boolean(q));
    return shuffleArray(customQuestions);
  }

  const pdfCore = getPdfCoreQuestionsForCategory(config.category);

  // If user selected Core Module Focus, serve the exact PDF core module items in randomized order
  if (config.poolMode === 'core') {
    if (config.category === 'add-code' && config.transition === 'B-to-C') {
      const heavyPdf = PDF_CORE_QUESTIONS.filter((q) => q.transition === 'B-to-C');
      const heavyExtra = LTO_QUESTIONS.filter(
        (q) => !q.isOfficialPdfCore && q.transition === 'B-to-C'
      );
      return shuffleArray(
        [...shuffleArray(heavyPdf), ...shuffleArray(heavyExtra)].slice(0, 8)
      );
    }
    if (pdfCore.length > 0) {
      return shuffleArray(pdfCore);
    }
  }

  // Primary pool tailored to the exact category & Add DL Code transition
  const exactMatches = LTO_QUESTIONS.filter((q) => {
    if (config.category === 'add-code') {
      if (config.transition) {
        return q.transition === config.transition;
      }
      return q.categories.includes('add-code');
    }
    if (config.category === 'signs') {
      return (
        q.domain === 'signs' ||
        q.categories.includes('signs') ||
        Boolean(q.visualId)
      );
    }
    return q.categories.includes(config.category);
  });

  // Deduplicate into category core vs other matching vs supplementary pools
  const seenIds = new Set<string>();
  const prioritizedPdf: Question[] = [];
  const otherExact: Question[] = [];

  for (const q of [...pdfCore, ...exactMatches]) {
    if (seenIds.has(q.id)) continue;
    seenIds.add(q.id);
    if (q.isOfficialPdfCore) {
      prioritizedPdf.push(q);
    } else {
      otherExact.push(q);
    }
  }

  const supplementary = LTO_QUESTIONS.filter((q) => !seenIds.has(q.id));
  const targetCount = Math.min(config.itemCount, LTO_QUESTIONS.length);

  let selectedDeck: Question[];

  if (config.poolMode === 'weak' && missedQuestionIds.length > 0) {
    const missedSet = new Set(missedQuestionIds);
    const missedPool = shuffleArray([
      ...prioritizedPdf.filter((q) => missedSet.has(q.id)),
      ...otherExact.filter((q) => missedSet.has(q.id)),
      ...supplementary.filter((q) => missedSet.has(q.id)),
    ]);
    const remainingPool = [
      ...shuffleArray([
        ...prioritizedPdf.filter((q) => !missedSet.has(q.id)),
        ...otherExact.filter((q) => !missedSet.has(q.id)),
      ]),
      ...shuffleArray(supplementary.filter((q) => !missedSet.has(q.id))),
    ];
    selectedDeck = [...missedPool, ...remainingPool].slice(0, targetCount);
  } else if (targetCount < 25) {
    // Short drills (e.g., Quick 10, Signs 15): draw purely at random across all matching items
    const combinedExact = shuffleArray([...prioritizedPdf, ...otherExact]);
    const combinedPool = [...combinedExact, ...shuffleArray(supplementary)];
    selectedDeck = combinedPool.slice(0, targetCount);
  } else {
    // Full official exams (25 / 60 items): include category matches + supplementary fill,
    // then shuffle the entire selected exam deck so item order is completely random
    const fullPool = [
      ...shuffleArray(prioritizedPdf),
      ...shuffleArray(otherExact),
      ...shuffleArray(supplementary),
    ];
    selectedDeck = fullPool.slice(0, targetCount);
  }

  return shuffleArray(selectedDeck);
}
