import type { ExamCategory, ExamConfig, Question } from '../types';
import { PDF_CORE_QUESTIONS } from './pdfQuestionBank';
import { LTO_QUESTIONS_PART_1 } from './questionsPart1';
import { LTO_QUESTIONS_PART_2 } from './questionsPart2';
import { LTO_QUESTIONS_PART_3 } from './questionsPart3';
import { LTO_QUESTIONS_PART_4 } from './questionsPart4';

/**
 * Unified, easily expandable LTO Bilingual Question Bank (127 unique items):
 * - 33 Official PDF Core Questions (TDC-01..08, NPRO-01..08, ADD-01..06, PRO-01..06, CDE-01..05)
 * - 94 Supplementary Verified LTMS Questions (including visual road signs, hill parking, quiet zones & road courtesy)
 */
export const LTO_QUESTIONS: Question[] = [
  ...PDF_CORE_QUESTIONS,
  ...LTO_QUESTIONS_PART_1,
  ...LTO_QUESTIONS_PART_2,
  ...LTO_QUESTIONS_PART_3,
  ...LTO_QUESTIONS_PART_4,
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
 * Builds a duplicate-free question deck tailored to the selected ExamConfig.
 * - 'core' mode serves the exact Official PDF Core Module Set (e.g., TDC-01..08, NPRO-01..08, ADD-01..06, PRO-01..06, CDE-01..05).
 * - 'official' mode ALWAYS prioritizes the matching Official PDF Core items first, then fills remaining
 *   slots up to official LTO exam length (25, 30, 40, or 60) from supplementary items with zero duplicates.
 */
export function buildExamDeck(
  config: ExamConfig,
  missedQuestionIds: string[] = []
): Question[] {
  if (config.customQuestionIds && config.customQuestionIds.length > 0) {
    return config.customQuestionIds
      .map((id) => getQuestionById(id))
      .filter((q): q is Question => Boolean(q));
  }

  const pdfCore = getPdfCoreQuestionsForCategory(config.category);

  // If user selected Core Module Focus, serve the exact PDF core module items in structured sequence
  if (config.poolMode === 'core') {
    if (config.category === 'add-code' && config.transition === 'B-to-C') {
      // For Light->Heavy (B->C), include heavy-vehicle PDF core items + transition-specific items
      const heavyPdf = PDF_CORE_QUESTIONS.filter((q) => q.transition === 'B-to-C');
      const heavyExtra = LTO_QUESTIONS.filter(
        (q) => !q.isOfficialPdfCore && q.transition === 'B-to-C'
      );
      return [...heavyPdf, ...heavyExtra].slice(0, 8);
    }
    if (pdfCore.length > 0) {
      return pdfCore;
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

  // Deduplicate keeping PDF Core first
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

  let orderedPool: Question[];

  if (config.poolMode === 'weak' && missedQuestionIds.length > 0) {
    const missedSet = new Set(missedQuestionIds);
    const missedFirst = [
      ...prioritizedPdf.filter((q) => missedSet.has(q.id)),
      ...otherExact.filter((q) => missedSet.has(q.id)),
      ...supplementary.filter((q) => missedSet.has(q.id)),
    ];
    const remaining = [
      ...prioritizedPdf.filter((q) => !missedSet.has(q.id)),
      ...shuffleArray(otherExact.filter((q) => !missedSet.has(q.id))),
      ...shuffleArray(supplementary.filter((q) => !missedSet.has(q.id))),
    ];
    orderedPool = [...missedFirst, ...remaining];
  } else {
    // Official LTMS simulation length: keep all matching PDF core questions guaranteed in the deck
    orderedPool = [
      ...prioritizedPdf,
      ...shuffleArray(otherExact),
      ...shuffleArray(supplementary),
    ];
  }

  return orderedPool.slice(0, Math.min(config.itemCount, orderedPool.length));
}
