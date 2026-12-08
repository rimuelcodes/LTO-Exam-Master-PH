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
    code: 'TDC-01',
    filterGroup: 'new-dl',
    title: {
      en: 'TDC Exam (Student Permit)',
      tl: 'TDC Exam (Student Permit)',
    },
    shortTitle: { en: 'TDC Student Permit', tl: 'TDC Student Permit' },
    description: {
      en: 'Theoretical Driving Course review covering basic road safety, traffic lights, pavement markings, and right-of-way. Includes 8 PDF Core Items (TDC-01 to TDC-08).',
      tl: 'Pagbabalik-aral para sa Theoretical Driving Course tungkol sa kaligtasan sa daan, ilaw-trapiko, guhit sa kalsada, at right-of-way (TDC-01 hanggang TDC-08).',
    },
    officialItems: 30,
    timeLimitMinutes: 60,
    passingPercentage: 80,
    badgeSummary: {
      en: '30 Items · 60 Mins · 80% Pass (24/30)',
      tl: '30 Tanong · 60 Min · 80% Pasado (24/30)',
    },
  },
  {
    id: 'non-prof',
    code: 'NPRO-40',
    filterGroup: 'new-dl',
    title: {
      en: 'Non-Professional DL',
      tl: 'Non-Professional DL',
    },
    shortTitle: { en: 'Non-Prof DL (Code B/B1)', tl: 'Non-Prof DL (Code B/B1)' },
    description: {
      en: 'Standard 40-item LTO Automated examination covering speed limits, parking clearances, 0.05% BAC, child car seats, and hill driving (NPRO-01 to NPRO-08).',
      tl: 'Karaniwang 40-item na pagsusulit sa LTO tungkol sa speed limits, pagparada, 0.05% BAC, child car seat, at pagmamaneho sa matarik (NPRO-01 hanggang NPRO-08).',
    },
    officialItems: 40,
    timeLimitMinutes: 60,
    passingPercentage: 75,
    highlightTag: { en: 'Most Popular', tl: 'Pinakamadalas' },
    badgeSummary: {
      en: '40 Items · 60 Mins · 75% Pass (30/40)',
      tl: '40 Tanong · 60 Min · 75% Pasado (30/40)',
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
    passingPercentage: 75,
    badgeSummary: {
      en: '60 Items · 60 Mins · 75% Pass (45/60)',
      tl: '60 Tanong · 60 Min · 75% Pasado (45/60)',
    },
  },
  {
    id: 'add-code',
    code: 'ADD-UP',
    filterGroup: 'new-dl',
    title: {
      en: 'Add DL Code (2W → 4W / B → A)',
      tl: 'Add DL Code (2W → 4W / B → A)',
    },
    shortTitle: { en: 'Add DL Code Bridging', tl: 'Add DL Code Bridging' },
    description: {
      en: 'Code-specific bridging exams (30–40 items, 60 mins, 75% pass) for 2W→4W (A→B), 4W→2W (B→A, 400cc rule), and Light→Heavy (B→C/D) (ADD-01 to ADD-06).',
      tl: 'Bridging exam (30–40 tanong, 60 min, 75% pasado) para sa 2W→4W (A→B), 4W→2W (B→A, 400cc rule), at Light→Heavy (B→C/D) (ADD-01 hanggang ADD-06).',
    },
    officialItems: 30,
    timeLimitMinutes: 60,
    passingPercentage: 75,
    badgeSummary: {
      en: '30–40 Items · 60 Mins · 75% Pass',
      tl: '30–40 Tanong · 60 Min · 75% Pasado',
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
    officialItems: 30,
    timeLimitMinutes: 60,
    passingPercentage: 75,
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
    officialItems: 30,
    timeLimitMinutes: 60,
    passingPercentage: 75,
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
    officialItems: 40,
    timeLimitMinutes: 60,
    passingPercentage: 75,
  },
];

export const OFFICIAL_EXAM_REFERENCE_TABLE = [
  {
    category: 'tdc' as ExamCategory,
    moduleLabel: 'Module 1: TDC (Student Permit)',
    officialItems: '30 items (Driving School)',
    timeLimit: '60 mins',
    passingScore: '80% (24/30)',
    coreQuestions: '8 Core Questions (TDC-01 to TDC-08)',
  },
  {
    category: 'non-prof' as ExamCategory,
    moduleLabel: 'Module 2: Non-Professional DL',
    officialItems: '40 items (LTO Automated)',
    timeLimit: '60 mins',
    passingScore: '75% (30/40)',
    coreQuestions: '8 Core Questions (NPRO-01 to NPRO-08)',
  },
  {
    category: 'add-code' as ExamCategory,
    moduleLabel: 'Module 3: Add DL Code (2W → 4W / B → A)',
    officialItems: '30–40 items (Code-specific)',
    timeLimit: '60 mins',
    passingScore: '75%',
    coreQuestions: '6 Core Questions (ADD-01 to ADD-06)',
  },
  {
    category: 'prof' as ExamCategory,
    moduleLabel: 'Module 4: Professional DL (PUV / Heavy)',
    officialItems: '60 items (LTO Automated)',
    timeLimit: '60 mins',
    passingScore: '75% (45/60)',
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
