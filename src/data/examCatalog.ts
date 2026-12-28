import type {
  AddCodeTransition,
  BilingualText,
  ExamCategory,
  RoadSignCatalogItem,
  TopicDomain,
} from '../types';

export interface ExamTrackMeta {
  id: ExamCategory;
  code: string;
  filterGroup: 'new-dl' | 'renewal' | 'signs';
  title: BilingualText;
  shortTitle: BilingualText;
  description: BilingualText;
  officialItems: number;
  timeLimitMinutes: number;
  passingPercentage: number;
  highlightTag?: BilingualText;
  badgeSummary: BilingualText;
}

export const EXAM_TRACKS: ExamTrackMeta[] = [
  {
    id: 'tdc',
    code: 'TDC-60',
    filterGroup: 'new-dl',
    title: {
      en: 'TDC Exam (Student Permit)',
      tl: 'TDC Exam (Student Permit)',
    },
    shortTitle: { en: 'TDC Student Permit', tl: 'TDC Student Permit' },
    description: {
      en: 'Theoretical Driving Course 60-item review covering basic road safety, traffic lights, pavement markings, and right-of-way. Includes 8 PDF Core Items (TDC-01 to TDC-08).',
      tl: '60-item na pagbabalik-aral para sa Theoretical Driving Course tungkol sa kaligtasan sa daan, ilaw-trapiko, guhit sa kalsada, at right-of-way (TDC-01 hanggang TDC-08).',
    },
    officialItems: 60,
    timeLimitMinutes: 60,
    passingPercentage: 80,
    badgeSummary: {
      en: '60 Items · 60 Mins · 80% Pass (48/60)',
      tl: '60 Tanong · 60 Min · 80% Pasado (48/60)',
    },
  },
  {
    id: 'non-prof',
    code: 'NPRO-60',
    filterGroup: 'new-dl',
    title: {
      en: 'Non-Professional DL (60 Items)',
      tl: 'Non-Professional DL (60 Tanong)',
    },
    shortTitle: { en: 'Non-Prof DL (Code B/B1)', tl: 'Non-Prof DL (Code B/B1)' },
    description: {
      en: 'Standard 60-item LTO Automated examination covering speed limits, parking clearances, 0.05% BAC, child car seats, and hill driving (NPRO-01 to NPRO-08).',
      tl: 'Karaniwang 60-item na pagsusulit sa LTO tungkol sa speed limits, pagparada, 0.05% BAC, child car seat, at pagmamaneho sa matarik (NPRO-01 hanggang NPRO-08).',
    },
    officialItems: 60,
    timeLimitMinutes: 60,
    passingPercentage: 80,
    highlightTag: { en: 'Most Popular', tl: 'Pinakamadalas' },
    badgeSummary: {
      en: '60 Items · 60 Mins · 80% Pass (48/60)',
      tl: '60 Tanong · 60 Min · 80% Pasado (48/60)',
    },
  },
  {
    id: 'prof',
    code: 'PRO-60',
    filterGroup: 'new-dl',
    title: {
      en: 'Professional DL (60 Items)',
      tl: 'Professional DL (60 Tanong)',
    },
    shortTitle: { en: 'Professional DL (Code C/D/E)', tl: 'Professional DL (Code C/D/E)' },
    description: {
      en: 'Comprehensive 60-item LTO Automated exam for PUVs, heavy trucks/buses, 0.00% BAC, EWDs, projecting cargo, and railroad crossings (PRO-01 to PRO-06).',
      tl: 'Komprehensibong 60-item na pagsusulit para sa PUV, truck, bus, 0.00% BAC, EWD, lampas na kargamento, at riles ng tren (PRO-01 hanggang PRO-06).',
    },
    officialItems: 60,
    timeLimitMinutes: 60,
    passingPercentage: 80,
    badgeSummary: {
      en: '60 Items · 60 Mins · 80% Pass (48/60)',
      tl: '60 Tanong · 60 Min · 80% Pasado (48/60)',
    },
  },
  {
    id: 'add-code',
    code: 'ADD-60',
    filterGroup: 'new-dl',
    title: {
      en: 'Add DL Code (2W → 4W / B → A)',
      tl: 'Add DL Code (2W → 4W / B → A)',
    },
    shortTitle: { en: 'Add DL Code Bridging', tl: 'Add DL Code Bridging' },
    description: {
      en: 'Full 60-item code/restriction bridging exams (60 mins, 80% pass = 48/60) for 2W→4W (A→B), 4W→2W (B→A, 400cc rule), and Light→Heavy (B→C/D) (ADD-01 to ADD-06).',
      tl: 'Buong 60-item na bridging exam (60 min, 80% pasado = 48/60) para sa 2W→4W (A→B), 4W→2W (B→A, 400cc rule), at Light→Heavy (B→C/D) (ADD-01 hanggang ADD-06).',
    },
    officialItems: 60,
    timeLimitMinutes: 60,
    passingPercentage: 80,
    badgeSummary: {
      en: '60 Items · 60 Mins · 80% Pass (48/60)',
      tl: '60 Tanong · 60 Min · 80% Pasado (48/60)',
    },
  },
  {
    id: 'cde',
    code: 'CDE-25',
    filterGroup: 'renewal',
    title: {
      en: 'CDE License Renewal (25 Items)',
      tl: 'CDE Pag-renew ng Lisensya (25 Tanong)',
    },
    shortTitle: { en: 'CDE Renewal (25 Items)', tl: 'CDE Renewal (25 Tanong)' },
    description: {
      en: 'Mandatory untimed LTMS Portal validation test (25 items, 50% pass = 13/25) covering 10-year validity, demerit brackets, and delinquent renewals (CDE-01 to CDE-05).',
      tl: 'Sapilitang untimed exam sa LTMS Portal (25 tanong, 50% pasado = 13/25) tungkol sa 10-taong bisa, demerit points, at delinquent renewal (CDE-01 hanggang CDE-05).',
    },
    officialItems: 25,
    timeLimitMinutes: 0,
    passingPercentage: 50,
    highlightTag: { en: 'Untimed · 50% Pass', tl: 'Walang Oras · 50% Pasado' },
    badgeSummary: {
      en: '25 Items · Untimed · 50% Pass (13/25)',
      tl: '25 Tanong · Walang Oras · 50% Pasado (13/25)',
    },
  },
  {
    id: 'signs',
    code: 'SIGNS-PH',
    filterGroup: 'signs',
    title: {
      en: 'Traffic Signs & Road Markings',
      tl: 'Mga Senyas Trapiko at Guhit sa Kalsada',
    },
    shortTitle: { en: 'PH Traffic Signs', tl: 'Mga Senyas Trapiko PH' },
    description: {
      en: 'Visual flashcards and rapid sign drills covering DPWH/LTO regulatory, warning, informative highway signs, pavement lines, and intersection diagrams.',
      tl: 'Biswal na flashcards at pagsasanay sa opisyal na regulatory, warning, at informative signs ng DPWH/LTO at mga diagram ng interseksyon.',
    },
    officialItems: 15,
    timeLimitMinutes: 20,
    passingPercentage: 80,
    badgeSummary: {
      en: 'Interactive SVG Flashcards & Drill',
      tl: 'Interaktibong SVG Flashcards at Drill',
    },
  },
];

export interface AddCodeTransitionMeta {
  id: AddCodeTransition;
  tag: BilingualText;
  title: BilingualText;
  shortLabel: string;
  targetClass: string;
  description: BilingualText;
  focusTopics: BilingualText;
  officialItems: number;
  timeLimitMinutes: number;
  passingPercentage: number;
}

export const ADD_CODE_TRANSITIONS: AddCodeTransitionMeta[] = [
  {
    id: 'A-to-B',
    tag: { en: 'Most Common Track', tl: 'Pinakamadalas na Track' },
    title: {
      en: '2-Wheels (A/A1) → 4-Wheels (B/B1/B2)',
      tl: '2-Gulong (A/A1) → 4-Gulong (B/B1/B2)',
    },
    shortLabel: 'Motorcycle (A/A1) → Light Vehicle (B/B1/B2)',
    targetClass: 'Light Passenger & Utility (B/B1/B2)',
    description: {
      en: 'Upgrade from motorcycle to 4-wheel private sedans, SUVs, and light vans. Focuses on pillar blind spots, incline/parallel parking, turning swing, and RA 11229 child car seats.',
      tl: 'Pag-upgrade mula motorsiklo patungong 4-wheel na kotse, SUV, at van. Nakatuon sa blind spots, pagparada sa ahon/lusong, pag-atras, at RA 11229.',
    },
    focusTopics: {
      en: 'Pillar Blind Spots · Parallel & Hill Parking · Expressway Lanes',
      tl: 'Blind Spots · Pagparada · Linya sa Expressway',
    },
    officialItems: 60,
    timeLimitMinutes: 60,
    passingPercentage: 80,
  },
  {
    id: 'B-to-A',
    tag: { en: 'Two-Wheel Dynamics', tl: 'Pang-Dalawang Gulong' },
    title: {
      en: '4-Wheels (B) → 2-Wheels (A/A1)',
      tl: '4-Gulong (B) → 2-Gulong (A/A1)',
    },
    shortLabel: 'Light Vehicle (B) → Motorcycle (A/A1)',
    targetClass: 'Motorcycle & Tricycle (A/A1)',
    description: {
      en: 'Add motorcycle endorsement to a 4-wheel license. Emphasizes the 400cc expressway rule, RA 10054 ICC helmets, RA 10666 child riders, 70/30 braking, and cornering dynamics.',
      tl: 'Pagdagdag ng motorsiklo sa lisensya ng kotse. Nakatuon sa 400cc expressway rule, RA 10054 helmet act, RA 10666, at tamang pagpreno ng motorsiklo.',
    },
    focusTopics: {
      en: '400cc Expressway Rule · RA 10054 Helmet · Counter-Steering',
      tl: '400cc Expressway · RA 10054 Helmet · Tamang Pagliko',
    },
    officialItems: 60,
    timeLimitMinutes: 60,
    passingPercentage: 80,
  },
  {
    id: 'B-to-C',
    tag: { en: 'Commercial / Heavy', tl: 'Pang-Komersyal / Mabigat' },
    title: {
      en: 'Light Vehicle (B) → Heavy Vehicles (C/D/E)',
      tl: 'Light Vehicle (B) → Mabibigat na Sasakyan (C/D/E)',
    },
    shortLabel: 'Light Vehicle (B) → Heavy Commercial (C/D/E)',
    targetClass: 'Heavy Trucks & Buses (C/D/CE)',
    description: {
      en: 'Commercial upgrade for rigid trucks, buses, and trailers. Covers "No-Zone" blind spots, off-tracking wide right turns, air-brake pressure, downhill engine braking, and EWD rules.',
      tl: 'Upgrade para sa malalaking trak, bus, at trailer. Saklaw ang "No-Zone" blind spots, off-tracking sa pagliko, air brakes, at EWD.',
    },
    focusTopics: {
      en: 'No-Zone Blind Spots · Off-Tracking · Air Brakes & Cargo',
      tl: 'No-Zone Blind Spots · Off-Tracking · Air Brakes at Karga',
    },
    officialItems: 60,
    timeLimitMinutes: 60,
    passingPercentage: 80,
  },
];

export const OFFICIAL_EXAM_REFERENCE_TABLE = [
  {
    category: 'tdc' as ExamCategory,
    moduleLabel: 'Module 1: TDC (Student Permit)',
    officialItems: '60 items (Driving School)',
    timeLimit: '60 mins',
    passingScore: '80% (48/60)',
    coreQuestions: '8 Core Questions (TDC-01 to TDC-08)',
  },
  {
    category: 'non-prof' as ExamCategory,
    moduleLabel: 'Module 2: Non-Professional DL',
    officialItems: '60 items (LTO Automated)',
    timeLimit: '60 mins',
    passingScore: '80% (48/60)',
    coreQuestions: '8 Core Questions (NPRO-01 to NPRO-08)',
  },
  {
    category: 'add-code' as ExamCategory,
    moduleLabel: 'Module 3: Add DL Code (2W → 4W / B → A / B → C)',
    officialItems: '60 items (All DL Codes)',
    timeLimit: '60 mins',
    passingScore: '80% (48/60)',
    coreQuestions: '6 Core Questions (ADD-01 to ADD-06)',
  },
  {
    category: 'prof' as ExamCategory,
    moduleLabel: 'Module 4: Professional DL (PUV / Heavy)',
    officialItems: '60 items (LTO Automated)',
    timeLimit: '60 mins',
    passingScore: '80% (48/60)',
    coreQuestions: '6 Core Questions (PRO-01 to PRO-06)',
  },
  {
    category: 'cde' as ExamCategory,
    moduleLabel: 'Module 5: CDE License Renewal',
    officialItems: '25 items (LTMS Portal)',
    timeLimit: 'Untimed',
    passingScore: '50% (13/25)',
    coreQuestions: '5 Core Questions (CDE-01 to CDE-05)',
  },
];

export const DOMAIN_LABELS: Record<
  TopicDomain,
  { title: BilingualText; subtitle: BilingualText }
> = {
  signs: {
    title: { en: 'Traffic Signs & Pavement Markings', tl: 'Mga Senyas Trapiko at Guhit sa Kalsada' },
    subtitle: { en: 'Regulatory, Warning, Informative & Lines', tl: 'Regulatory, Babala, Impormatibo at Linya' },
  },
  'right-of-way': {
    title: { en: 'Right of Way & Road Courtesy', tl: 'Karapatan sa Daan at Disiplina' },
    subtitle: { en: 'RA 4136 Intersections, Rotondas & Merging', tl: 'RA 4136 Interseksyon, Rotonda at Pag-merge' },
  },
  'laws-fines': {
    title: { en: 'Philippine Traffic Laws & Fines', tl: 'Mga Batas-Trapiko at Multa sa Pilipinas' },
    subtitle: { en: 'RA 4136, RA 10930, RA 10913 & JAO 2014-01', tl: 'RA 4136, RA 10930, RA 10913 at JAO 2014-01' },
  },
  'vehicle-safety': {
    title: { en: 'Vehicle Dynamics & Emergencies', tl: 'Operasyon ng Sasakyan at Emergency' },
    subtitle: { en: 'Blind Spots, Braking, Blowouts & BLOWBAGETS', tl: 'Blind Spots, Pagpreno, Putok ng Gulong at BLOWBAGETS' },
  },
};

export const ROAD_SIGNS_CATALOG: RoadSignCatalogItem[] = [
  {
    id: 'no-entry',
    dpwhCode: 'R1-1',
    group: 'regulatory',
    name: { en: 'No Entry for All Vehicles', tl: 'Bawal Pumasok ang Lahat ng Sasakyan' },
    meaning: {
      en: 'Strictly prohibits all motor vehicles from entering the roadway or one-way exit.',
      tl: 'Mahigpit na ipinagbabawal ang pagpasok ng anumang sasakyan sa kalsadang ito.',
    },
    penaltyNote: { en: 'JAO 2014-01: Disregarding Traffic Sign', tl: 'JAO 2014-01: Pagsuway sa Senyas Trapiko' },
  },
  {
    id: 'stop',
    dpwhCode: 'R1-1A',
    group: 'regulatory',
    name: { en: 'STOP (Full Halt)', tl: 'HINTO (Ganap na Pagtigil)' },
    meaning: {
      en: 'Come to a complete stop before the stop line or crosswalk; yield to all cross traffic and pedestrians.',
      tl: 'Ganap na huminto bago ang stop line o tawiran at magbigay-daan bago umandar.',
    },
    penaltyNote: { en: 'Unique octagon shape recognizable from all angles', tl: 'Natatanging hugis-oktagono upang madaling makilala' },
  },
  {
    id: 'give-way',
    dpwhCode: 'R1-2',
    group: 'regulatory',
    name: { en: 'Give Way / Yield', tl: 'Magbigay-Daan (Give Way)' },
    meaning: {
      en: 'Slow down and yield priority to vehicles on the main road or circulating inside a rotonda.',
      tl: 'Magpabagal at magbigay-daan sa mga sasakyan sa pangunahing kalsada o nasa loob ng rotonda.',
    },
    penaltyNote: { en: 'Only inverted red-bordered triangle sign', tl: 'Tanging baliktad na tatsulok na senyas trapiko' },
  },
  {
    id: 'no-u-turn',
    dpwhCode: 'R3-16',
    group: 'regulatory',
    name: { en: 'No U-Turn', tl: 'Bawal Mag-U-Turn' },
    meaning: {
      en: 'Making a 180-degree turn to reverse direction is strictly prohibited at this junction.',
      tl: 'Mahigpit na ipinagbabawal ang pag-ikot pabalik sa kabilang direksyon dito.',
    },
    penaltyNote: { en: 'Common along EDSA, C5 & divided avenues', tl: 'Karaniwan sa EDSA, C5 at malalapad na abenida' },
  },
  {
    id: 'no-overtaking',
    dpwhCode: 'R3-10',
    group: 'regulatory',
    name: { en: 'No Overtaking', tl: 'Bawal Mag-Overtake' },
    meaning: {
      en: 'Passing slower vehicles ahead is forbidden due to blind curves, bridges, or oncoming risks.',
      tl: 'Bawal lumagpas sa nauunang sasakyan dahil sa kurbada, tulay, o kasalubong na panganib.',
    },
    penaltyNote: { en: 'RA 4136 Sec. 41 Restriction', tl: 'Pagbabawal sa ilalim ng RA 4136 Sec. 41' },
  },
  {
    id: 'no-parking',
    dpwhCode: 'R5-1',
    group: 'regulatory',
    name: { en: 'No Parking', tl: 'Bawal Pumarada' },
    meaning: {
      en: 'Do not leave a vehicle parked/unattended. Brief passenger drop-off is allowed only if not marked "No Stopping".',
      tl: 'Bawal pumarada o iwanan ang sasakyan. Maaaring magbaba nang saglit kung hindi "No Stopping".',
    },
    penaltyNote: { en: 'Hazard lights do NOT exempt illegal parking', tl: 'Hindi dahilan ang hazard lights sa maling pagparada' },
  },
  {
    id: 'no-stopping',
    dpwhCode: 'R5-4',
    group: 'regulatory',
    name: { en: 'No Stopping Anytime', tl: 'Bawal Huminto Kailanman' },
    meaning: {
      en: 'Stricter than No Parking — prohibits even brief passenger drop-off or pick-up unless obeying traffic signals or enforcers.',
      tl: 'Mas mahigpit kaysa No Parking — bawal huminto kahit saglit na pagbaba o pagsakay ng pasahero.',
    },
    penaltyNote: { en: 'JAO 2014-01: Obstruction / Disregarding Sign', tl: 'JAO 2014-01: Obstruction / Pagsuway sa Senyas' },
  },
  {
    id: 'no-left-turn',
    dpwhCode: 'R3-13',
    group: 'regulatory',
    name: { en: 'No Left Turn', tl: 'Bawal Lumiko Pakaliwa' },
    meaning: {
      en: 'Left turns are strictly prohibited at this junction. Proceed straight to a permitted turn or U-turn slot.',
      tl: 'Mahigpit na ipinagbabawal ang pagliko pakaliwa rito. Dumiretso sa pinapayagang likuan o U-turn slot.',
    },
    penaltyNote: { en: 'Also prohibits U-turns unless signed otherwise', tl: 'Karaniwang bawal din ang U-turn rito' },
  },
  {
    id: 'no-right-turn',
    dpwhCode: 'R3-14',
    group: 'regulatory',
    name: { en: 'No Right Turn', tl: 'Bawal Lumiko Pakanan' },
    meaning: {
      en: 'Prohibits turning right into the intersecting roadway even when the traffic signal is green.',
      tl: 'Ipinagbabawal ang pagliko pakanan sa kalyeng iyon kahit berde ang traffic light.',
    },
    penaltyNote: { en: 'Often protects opposing one-way streets', tl: 'Kadalasang nagbabantay sa pasalubong na one-way' },
  },
  {
    id: 'no-blowing-horn',
    dpwhCode: 'R2-8',
    group: 'regulatory',
    name: { en: 'No Blowing of Horns (Quiet Zone)', tl: 'Bawal Bumusina (Tahimik na Lugar)' },
    meaning: {
      en: 'Strictly prohibits honking near hospitals, churches, schools, and quiet zones unless averting an imminent collision.',
      tl: 'Bawal bumusina malapit sa ospital, simbahan, at paaralan maliban kung iiwas sa tiyak na aksidente.',
    },
    penaltyNote: { en: 'Observe silence in hospitals & churches', tl: 'Panatilihin ang katahimikan sa ospital at simbahan' },
  },
  {
    id: 'one-way-right',
    dpwhCode: 'R2-1',
    group: 'regulatory',
    name: { en: 'One-Way Traffic', tl: 'One-Way na Daan' },
    meaning: {
      en: 'Traffic moves strictly in the direction of the arrow. Entering against the arrow is illegal counterflow.',
      tl: 'Isang direksyon lamang ang daloy ng trapiko ayon sa palaso. Bawal pumasok nang pasalubong.',
    },
    penaltyNote: { en: 'Counterflow is a grave reckless driving violation', tl: 'Mabigat na paglabag ang counterflow' },
  },
  {
    id: 'keep-right',
    dpwhCode: 'R2-3',
    group: 'regulatory',
    name: { en: 'Keep Right (Mandatory)', tl: 'Manatili sa Kanan (Mandatory)' },
    meaning: {
      en: 'Mandatory blue circular sign requiring all vehicles to pass strictly to the right of the center island or divider.',
      tl: 'Mandatory na senyas na nag-uutos na dumaan lamang sa kanang bahagi ng traffic island o harang.',
    },
    penaltyNote: { en: 'Blue circle = mandatory regulatory instruction', tl: 'Asul na bilog = sapilitang utos sa daan' },
  },
  {
    id: 'speed-limit-60',
    dpwhCode: 'R4-1',
    group: 'regulatory',
    name: { en: 'Maximum Speed Limit (60 km/h)', tl: 'Pinakamataas na Bilis (60 km/h)' },
    meaning: {
      en: 'Indicates the maximum lawful speed under ideal weather and traffic conditions.',
      tl: 'Pinakamataas na legal na bilis sa maayos na kondisyon ng daan at panahon.',
    },
    penaltyNote: { en: 'RA 4136 Sec. 35 Overspeeding Law', tl: 'RA 4136 Sec. 35 Batas sa Bilis' },
  },
  {
    id: 'no-motorcycles',
    dpwhCode: 'R2-5',
    group: 'regulatory',
    name: { en: 'No Motorcycles (<400cc Expressway)', tl: 'Bawal ang Motorsiklo (<400cc Expressway)' },
    meaning: {
      en: 'Prohibits entry of motorcycles (on expressways, applies to all sub-400cc motorcycles per DPWH DO 123).',
      tl: 'Nagbabawal sa pagpasok ng motorsiklo (sa expressway, bawal ang mas mababa sa 400cc).',
    },
    penaltyNote: { en: '400cc+ required on NLEX/SLEX/CALAX/SCTEX', tl: '400cc pataas lamang sa mga expressway' },
  },
  {
    id: 'no-trucks',
    dpwhCode: 'R2-4',
    group: 'regulatory',
    name: { en: 'No Heavy Trucks', tl: 'Bawal ang Malalaking Trak' },
    meaning: {
      en: 'Prohibits entry of heavy commercial cargo trucks due to weight limits, flyover capacity, or truck ban hours.',
      tl: 'Ipinagbabawal ang pagdaan ng mabibigat na trak dahil sa limitasyon ng tulay o truck ban.',
    },
    penaltyNote: { en: 'Applies whether truck is loaded or empty', tl: 'Umiiral may karga man o bakante ang trak' },
  },
  {
    id: 'pedestrian-crossing',
    dpwhCode: 'W6-1',
    group: 'warning',
    name: { en: 'Pedestrian Crossing Ahead', tl: 'Tawiran ng Tao sa Unahan' },
    meaning: {
      en: 'Warns drivers of an upcoming zebra crosswalk. Slow down and yield to crossing pedestrians.',
      tl: 'Nagbababala ng tawiran ng tao sa unahan. Magpabagal at magbigay-daan sa mga tumatawid.',
    },
    penaltyNote: { en: 'Never overtake a vehicle stopped at a crosswalk', tl: 'Huwag mag-overtake sa huminto sa tawiran' },
  },
  {
    id: 'slippery-road',
    dpwhCode: 'W5-5',
    group: 'warning',
    name: { en: 'Slippery When Wet', tl: 'Madulas ang Kalsada Kapag Basa' },
    meaning: {
      en: 'Road surface loses traction easily during rain. Reduce speed smoothly and avoid hard braking.',
      tl: 'Madulas ang aspalto kapag umuulan. Magpabagal at iwasan ang biglaang preno.',
    },
    penaltyNote: { en: 'Double following distance to 4+ seconds', tl: 'Doblehin ang agwat sa 4+ segundo' },
  },
  {
    id: 'sharp-curve-right',
    dpwhCode: 'W1-1',
    group: 'warning',
    name: { en: 'Sharp Curve to the Right', tl: 'Matalim na Kurbada Pakanan' },
    meaning: {
      en: 'Hazardous sharp right bend ahead. Slow down BEFORE entering the curve and stay inside your lane.',
      tl: 'May matalim na liko pakanan sa unahan. Magpabagal BAGO pumasok sa kurbada.',
    },
    penaltyNote: { en: 'Do not overtake within blind curves', tl: 'Bawal mag-overtake sa kurbada' },
  },
  {
    id: 'winding-road',
    dpwhCode: 'W1-5',
    group: 'warning',
    name: { en: 'Winding Road Ahead', tl: 'Pasikot-sikot na Kalsada sa Unahan' },
    meaning: {
      en: 'Series of three or more reverse curves ahead. Slow down before entering, stay in lane, and never overtake.',
      tl: 'Sunod-sunod na kurbada sa unahan. Magpabagal bago pumasok, manatili sa sariling linya, at huwag mag-overtake.',
    },
    penaltyNote: { en: 'Common on mountain passes & provincial roads', tl: 'Karaniwan sa bulubunduking highway' },
  },
  {
    id: 'road-narrows',
    dpwhCode: 'W4-1',
    group: 'warning',
    name: { en: 'Road Narrows Ahead', tl: 'Kumikitid ang Kalsada sa Unahan' },
    meaning: {
      en: 'Roadway width decreases ahead (narrow bridge or bottleneck). Slow down, merge carefully, and do not overtake.',
      tl: 'Kumikitid ang lapad ng kalsada sa unahan. Magpabagal, mag-merge nang maayos, at bawal mag-overtake.',
    },
    penaltyNote: { en: 'Watch for oncoming vehicles in narrow bridges', tl: 'Bantayan ang kasalubong sa makitid na tulay' },
  },
  {
    id: 'two-way-traffic',
    dpwhCode: 'W5-6',
    group: 'warning',
    name: { en: 'Two-Way Traffic Ahead', tl: 'Two-Way Traffic sa Unahan' },
    meaning: {
      en: 'One-way or divided roadway is ending; expect oncoming traffic in the opposing lane and keep strictly right.',
      tl: 'Matatapos na ang one-way o divided road; asahan ang kasalubong na sasakyan at manatili sa kanan.',
    },
    penaltyNote: { en: 'Stay inside the right-hand lane immediately', tl: 'Lumipat agad sa kanang linya' },
  },
  {
    id: 'falling-rocks',
    dpwhCode: 'W5-4',
    group: 'warning',
    name: { en: 'Falling Rocks / Landslide Zone', tl: 'Bumabagsak na Bato / Landslide' },
    meaning: {
      en: 'Watch for fallen rocks or debris on the roadway and never stop or park beneath cliffs, especially during rain.',
      tl: 'Maging alerto sa mga bato o guho sa kalsada at huwag huminto o pumarada sa ilalim ng bangin.',
    },
    penaltyNote: { en: 'Extra caution during monsoon rains', tl: 'Dobleng pag-iingat kapag umuulan' },
  },
  {
    id: 'steep-descent',
    dpwhCode: 'W5-2',
    group: 'warning',
    name: { en: 'Steep Descent Ahead', tl: 'Matarik na Lusong sa Unahan' },
    meaning: {
      en: 'Long steep downhill grade ahead. Downshift to a lower gear BEFORE descending to use engine braking and avoid brake fade.',
      tl: 'Matarik na pababang daan sa unahan. Magbaba ng gear BAGO lumusong upang gamitin ang engine braking.',
    },
    penaltyNote: { en: 'Never coast downhill in Neutral', tl: 'Huwag kailanman mag-Neutral sa pababa' },
  },
  {
    id: 'road-works',
    dpwhCode: 'W7-1',
    group: 'warning',
    name: { en: 'Road Works / Men at Work', tl: 'May Ginagawang Kalsada' },
    meaning: {
      en: 'Active road construction or maintenance ahead. Slow down, obey flagmen and cones, and watch for workers.',
      tl: 'May ginagawa o inaayos na kalsada sa unahan. Magpabagal, sundin ang flagman, at mag-ingat sa mga manggagawa.',
    },
    penaltyNote: { en: 'Obey temporary work-zone speed limits', tl: 'Sundin ang pansamantalang speed limit' },
  },
  {
    id: 'railroad-crossing',
    dpwhCode: 'W6-4',
    group: 'warning',
    name: { en: 'Railroad Crossing Ahead', tl: 'Tawiran ng Tren sa Unahan' },
    meaning: {
      en: 'Advance warning of a railway track crossing. Look and listen both ways; buses/tankers must stop fully.',
      tl: 'Babala ng riles ng tren sa unahan. Tumingin at makinig sa magkabilang panig.',
    },
    penaltyNote: { en: 'Never stop or shift gears on the tracks', tl: 'Huwag huminto sa ibabaw ng riles' },
  },
  {
    id: 'school-zone',
    dpwhCode: 'W6-2',
    group: 'warning',
    name: { en: 'School Zone Ahead', tl: 'School Zone sa Unahan' },
    meaning: {
      en: 'Children crossing ahead. Observe the mandatory 20 km/h maximum speed limit under RA 4136.',
      tl: 'May mga batang tumatawid. Sundin ang 20 km/h speed limit sa ilalim ng RA 4136.',
    },
    penaltyNote: { en: 'RA 4136 Sec. 35: Max 20 km/h', tl: 'RA 4136 Sec. 35: Pinakamataas 20 km/h' },
  },
  {
    id: 'hospital',
    dpwhCode: 'G4-1',
    group: 'informative',
    name: { en: 'Hospital Zone', tl: 'Lugar ng Ospital' },
    meaning: {
      en: 'Indicates proximity to a hospital. Refrain from unnecessary honking and give immediate way to ambulances.',
      tl: 'May malapit na ospital. Iwasan ang pagbusina at agad na magbigay-daan sa ambulansya.',
    },
    penaltyNote: { en: 'Quiet zone — no unnecessary horn use', tl: 'Tahimik na lugar — iwasan ang pagbusina' },
  },
  {
    id: 'church-zone',
    dpwhCode: 'G4-5',
    group: 'informative',
    name: { en: 'Church / Place of Worship', tl: 'Simbahan / Bahay-Sambahan' },
    meaning: {
      en: 'Indicates proximity to a church or house of worship. Slow down, avoid honking, and yield to crossing worshippers.',
      tl: 'May malapit na simbahan o bahay-sambahan. Magpabagal, huwag bumusina, at magbigay-daan sa mga nagsisimba.',
    },
    penaltyNote: { en: 'Quiet & high-pedestrian courtesy zone', tl: 'Tahimik na lugar — mag-ingat sa matatanda at bata' },
  },
  {
    id: 'expressway-start',
    dpwhCode: 'G1-1',
    group: 'informative',
    name: { en: 'Expressway Entrance', tl: 'Pasukan ng Expressway' },
    meaning: {
      en: 'Marks controlled-access expressway rules: 60 km/h min, 100 km/h max (Class 1), 80 km/h max (trucks), 400cc+ bikes only.',
      tl: 'Mga patakaran sa expressway: 60 km/h min, 100 km/h max (kotse), 80 km/h max (trak), 400cc+ motorsiklo lamang.',
    },
    penaltyNote: { en: 'Leftmost lane strictly for overtaking', tl: 'Pinakakaliwang linya para sa pag-overtake lamang' },
  },
  {
    id: 'double-yellow-line',
    dpwhCode: 'PM-01',
    group: 'markings',
    name: { en: 'Double Solid Yellow Center Line', tl: 'Dobleng Buong Dilaw na Linya' },
    meaning: {
      en: 'Separates opposing traffic flows. Crossing over to overtake is strictly forbidden from BOTH directions.',
      tl: 'Naghihiwalay ng kasalubong na trapiko. Mahigpit na bawal tumawid upang mag-overtake sa magkabilang panig.',
    },
    penaltyNote: { en: 'High-risk counterflow / collision zone', tl: 'Mapanganib na lugar para sa counterflow' },
  },
  {
    id: 'intersection-4way',
    dpwhCode: 'ROW-01',
    group: 'markings',
    name: { en: '4-Way Uncontrolled Right of Way', tl: 'Karapatan sa Daan sa 4-Way Interseksyon' },
    meaning: {
      en: 'When two vehicles arrive simultaneously at an uncontrolled intersection, the vehicle on the LEFT yields to the vehicle on the RIGHT.',
      tl: 'Kapag sabay dumating sa walang-ilaw na interseksyon, ang nasa KALIWA ay magbibigay-daan sa nasa KANAN.',
    },
    penaltyNote: { en: 'RA 4136 Sec. 42(a) Yield-to-Right Rule', tl: 'RA 4136 Sec. 42(a) Magbigay-daan sa Kanan' },
  },
  {
    id: 'intersection-rotonda',
    dpwhCode: 'ROW-02',
    group: 'markings',
    name: { en: 'Rotonda (Roundabout) Priority', tl: 'Karapatan sa Daan sa Rotonda' },
    meaning: {
      en: 'Vehicles already circulating inside the rotonda always have right of way over vehicles waiting to enter.',
      tl: 'Ang mga sasakyang nasa loob na ng rotonda ang laging may karapatan laban sa mga papasok pa lamang.',
    },
    penaltyNote: { en: 'Circulate counter-clockwise in the Philippines', tl: 'Counter-clockwise ang ikot sa Pilipinas' },
  },
  {
    id: 'truck-blind-spots',
    dpwhCode: 'HV-01',
    group: 'markings',
    name: { en: 'Heavy Truck "No-Zone" Blind Spots', tl: 'Mga "No-Zone" Blind Spot ng Malaking Trak' },
    meaning: {
      en: 'Large trucks have massive blind spots directly in front, behind, and especially across the entire right (passenger) side.',
      tl: 'Malaki ang blind spot ng trak sa harap, likod, at lalo na sa buong kanang gilid nito.',
    },
    penaltyNote: { en: 'If you cannot see the truck’s mirrors, the driver cannot see you', tl: 'Kung hindi mo nakikita ang salamin ng trak, hindi ka nakikita ng drayber' },
  },
  {
    id: 'parking-uphill-curb',
    dpwhCode: 'PK-01',
    group: 'markings',
    name: { en: 'Parking Uphill WITH a Curb', tl: 'Pagparada nang Pa-ahon na MAY Bangketa' },
    meaning: {
      en: 'Turn front wheels AWAY from the curb (to the LEFT — "Up, Up, and Away!"), engage handbrake, and shift to 1st/Park gear.',
      tl: 'Ipaling ang gulong sa harap PALAYO sa bangketa (PAKALIWA), ihila ang handbrake, at ilagay sa 1st o Park gear.',
    },
    penaltyNote: { en: 'Tire wedges against curb if brakes fail', tl: 'Sasandal ang gulong sa bangketa kung aatras' },
  },
  {
    id: 'parking-downhill-curb',
    dpwhCode: 'PK-02',
    group: 'markings',
    name: { en: 'Parking Downhill WITH a Curb', tl: 'Pagparada nang Pa-lusong na MAY Bangketa' },
    meaning: {
      en: 'Turn front wheels TOWARD the curb (to the RIGHT), engage handbrake firmly, and shift into Reverse (MT) or Park (AT).',
      tl: 'Ipaling ang gulong sa harap PAPUNTA sa bangketa (PAKANAN), ihila ang handbrake, at ilagay sa Reverse o Park.',
    },
    penaltyNote: { en: 'Curb stops forward roll into traffic', tl: 'Pipigilan ng bangketa ang pag-usad pasulong' },
  },
  {
    id: 'parking-no-curb',
    dpwhCode: 'PK-03',
    group: 'markings',
    name: { en: 'Hill Parking WITHOUT a Curb', tl: 'Pagparada sa Matarik nang WALANG Bangketa' },
    meaning: {
      en: 'Whether uphill OR downhill with NO curb, always turn front wheels TOWARD the right shoulder so the vehicle rolls off the road.',
      tl: 'Pa-ahon man o pa-lusong na WALANG bangketa, laging ipaling ang gulong PAKANAN patungo sa gilid ng daan.',
    },
    penaltyNote: { en: 'Prevents runaway car from swinging into traffic', tl: 'Iiwas na pumasok ang sasakyan sa gitna ng trapiko' },
  },
];

export const TRAFFIC_LAWS_CHEATSHEET = [
  {
    code: 'RA 4136',
    title: { en: 'Land Transportation and Traffic Code', tl: 'Batas sa Transportasyong Panlupa at Trapiko' },
    summary: {
      en: 'Core Philippine traffic code governing driver licensing, speed limits (20/30/40/50/80 km/h), right-of-way at intersections (Sec. 42), overtaking on the left (Sec. 41), prohibited parking (4m hydrant / 6m corner), and accident duties (Sec. 55).',
      tl: 'Pangunahing batas-trapiko ng Pilipinas sa pagkuha ng lisensya, speed limits (20/30/40/50/80 km/h), right-of-way (Sec. 42), pag-overtake sa kaliwa, bawal na paradahan (4m hydrant / 6m kanto), at tungkulin sa aksidente.',
    },
  },
  {
    code: 'RA 10930',
    title: { en: '10-Year Driver’s License & Demerit System', tl: '10-Taong Lisensya at Demerit Point System' },
    summary: {
      en: 'Grants 10-year renewal validity to drivers with 0 demerit points (5 years if with violations). Grave = 5 pts, Less Grave = 3 pts, Light = 1 pt; 10+ pts requires Re-orientation Course; 40+ pts leads to revocation. Mandatory untimed 25-item CDE exam (50% pass = 13/25).',
      tl: 'Nagbibigay ng 10-taong lisensya sa walang paglabag (0 demerit points). Grave = 5 pts, Less Grave = 3 pts, Light = 1 pt; 10+ puntos = Re-orientation Course; 40+ puntos = pagbawi ng lisensya. Kailangan ang 25-item CDE exam (50% pasado = 13/25).',
    },
  },
  {
    code: 'RA 10913',
    title: { en: 'Anti-Distracted Driving Act (ADDA)', tl: 'Batas Laban sa Distracted Driving' },
    summary: {
      en: 'Bans holding/using phones while driving OR stopped at red traffic lights. Hands-free navigation devices are permitted only if mounted within 4 inches of the dashboard line of sight. Exceptions apply only for emergency calls to authorities.',
      tl: 'Nagbabawal sa paggamit ng cellphone habang nagmamaneho o nakahinto sa red light. Pinapayagan lamang ang GPS mount sa loob ng 4 pulgada mula sa dashboard o pagtawag sa awtoridad sa emergency.',
    },
  },
  {
    code: 'RA 10054 & RA 10666',
    title: { en: 'Motorcycle Helmet & Child Rider Safety Acts', tl: 'Batas sa Helmet at Kaligtasan ng Bata sa Motorsiklo' },
    summary: {
      en: 'RA 10054 mandates DTI-certified PS/ICC helmets for both rider and passenger on all roads. RA 10666 allows children on motorcycles ONLY if feet reach foot pegs, arms grasp the rider’s waist, and a standard helmet is worn.',
      tl: 'Iniuutos ng RA 10054 ang helmet na may PS/ICC sticker para sa drayber at angkas. Pinapayagan lamang ng RA 10666 ang batang angkas kung abot ang foot pegs, abot ang baywang ng drayber, at may suot na tamang helmet.',
    },
  },
  {
    code: 'RA 10586',
    title: { en: 'Anti-Drunk and Drugged Driving Act', tl: 'Batas Laban sa Pagmamaneho nang Lasing o Langong sa Droga' },
    summary: {
      en: 'BAC limit: 0.05% for private Non-Pro car drivers, STRICT 0.00% zero-tolerance for PUVs, trucks, buses, and motorcycles. Refusing mandatory breath analyzer testing causes automatic license confiscation & revocation.',
      tl: 'BAC limit: 0.05% para sa pribadong kotse, MAHIGPIT NA 0.00% para sa PUV, trak, bus, at motorsiklo. Ang pagtanggi sa breath analyzer ay awtomatikong pagkumpiska at pagkansela ng lisensya.',
    },
  },
  {
    code: 'RA 8750 & RA 11229',
    title: { en: 'Seat Belt & Child Car Seat Laws', tl: 'Batas sa Seat Belt at Child Car Seat' },
    summary: {
      en: 'RA 8750 mandates seat belt use for drivers and front/back passengers (and front-row PUV/bus riders). RA 11229 requires children 12 and under (shorter than 150 cm / 4\'11") to ride in the rear seat in an approved Child Restraint System.',
      tl: 'Iniuutos ng RA 8750 ang paggamit ng seat belt. Kinakailangan sa RA 11229 na ang batang 12 pababa (mas mababa sa 150 cm) ay nasa likurang upuan at nakakabit sa Child Car Seat.',
    },
  },
];
