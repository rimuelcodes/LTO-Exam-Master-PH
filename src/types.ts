export type ExamCategory =
  | 'tdc'
  | 'non-prof'
  | 'prof'
  | 'add-code'
  | 'cde'
  | 'signs';

export type AddCodeTransition = 'A-to-B' | 'B-to-A' | 'B-to-C';

export type LearningMode = 'study' | 'simulation';

export type LanguageMode = 'en' | 'tl' | 'dual';

export type PoolMode = 'official' | 'core' | 'weak';

export type TopicDomain =
  | 'signs'
  | 'right-of-way'
  | 'laws-fines'
  | 'vehicle-safety';

export type SignVisualId =
  | 'no-entry'
  | 'stop'
  | 'give-way'
  | 'no-u-turn'
  | 'no-overtaking'
  | 'no-parking'
  | 'no-stopping'
  | 'no-left-turn'
  | 'no-right-turn'
  | 'no-blowing-horn'
  | 'one-way-right'
  | 'keep-right'
  | 'speed-limit-60'
  | 'no-motorcycles'
  | 'no-trucks'
  | 'pedestrian-crossing'
  | 'slippery-road'
  | 'sharp-curve-right'
  | 'winding-road'
  | 'road-narrows'
  | 'two-way-traffic'
  | 'falling-rocks'
  | 'steep-descent'
  | 'road-works'
  | 'railroad-crossing'
  | 'school-zone'
  | 'hospital'
  | 'church-zone'
  | 'expressway-start'
  | 'intersection-4way'
  | 'intersection-rotonda'
  | 'truck-blind-spots'
  | 'double-yellow-line'
  | 'parking-uphill-curb'
  | 'parking-downhill-curb'
  | 'parking-no-curb';

export interface BilingualText {
  en: string;
  tl: string;
}

export type OptionId = 'A' | 'B' | 'C';

export interface QuestionOption {
  id: OptionId;
  en: string;
  tl: string;
}

export interface Question {
  id: string;
  codeLabel?: string;
  isOfficialPdfCore?: boolean;
  categories: ExamCategory[];
  transition?: AddCodeTransition;
  domain: TopicDomain;
  dpwhCode?: string;
  lawCitation: string;
  ruleOfThumb: BilingualText;
  visualId?: SignVisualId;
  visualCaption?: BilingualText;
  prompt: BilingualText;
  options: QuestionOption[];
  correctOptionId: OptionId;
  explanation: BilingualText;
}

export interface ExamConfig {
  category: ExamCategory;
  transition?: AddCodeTransition;
  mode: LearningMode;
  language: LanguageMode;
  poolMode: PoolMode;
  itemCount: number;
  timeLimitMinutes: number;
  passingPercentage: number;
  customQuestionIds?: string[];
  customTitle?: string;
}

export interface ExamSessionResult {
  id: string;
  referenceCode: string;
  timestamp: string;
  category: ExamCategory;
  transition?: AddCodeTransition;
  title: string;
  mode: LearningMode;
  totalItems: number;
  correctCount: number;
  missedCount: number;
  scorePercent: number;
  passingPercentage: number;
  passed: boolean;
  durationSeconds: number;
  timeLimitSeconds: number;
  questionIds: string[];
  answers: Record<string, OptionId | undefined>;
  flaggedIds: string[];
}

export interface RoadSignCatalogItem {
  id: SignVisualId;
  dpwhCode: string;
  group: 'regulatory' | 'warning' | 'informative' | 'markings';
  name: BilingualText;
  meaning: BilingualText;
  penaltyNote: BilingualText;
}

export type AppView =
  | 'landing'
  | 'home'
  | 'study-guide'
  | 'config'
  | 'exam'
  | 'results'
  | 'bookmarks'
  | 'history';
