import type { Question } from '../types';

/**
 * Official 33-Item Bilingual Core Question Bank extracted directly from the
 * LTO Driver's License Master Reviewer Question Bank (EN / TL) PDF:
 * - Module 1 (TDC / Student Permit): TDC-01 to TDC-08 (8 items)
 * - Module 2 (Non-Professional DL): NPRO-01 to NPRO-08 (8 items)
 * - Module 3 (Add DL Code 2W->4W / B->A): ADD-01 to ADD-06 (6 items)
 * - Module 4 (Professional DL PUV / Heavy): PRO-01 to PRO-06 (6 items)
 * - Module 5 (CDE License Renewal): CDE-01 to CDE-05 (5 items)
 */
export const PDF_CORE_QUESTIONS: Question[] = [
  // =========================================================================
  // MODULE 1: TDC (Student Permit) — TDC-01 to TDC-08
  // =========================================================================
  {
    id: 'pdf-tdc-01',
    codeLabel: 'TDC-01',
    isOfficialPdfCore: true,
    categories: ['tdc'],
    domain: 'laws-fines',
    lawCitation: "RA 10930 / LTO Citizen's Charter",
    ruleOfThumb: {
      en: 'Student Permit minimum age: 16 years old + 15-hour TDC + parental consent if under 18.',
      tl: 'Pinakamababang edad sa Student Permit: 16 taong gulang + 15-oras na TDC + pahintulot ng magulang kung wala pang 18.',
    },
    prompt: {
      en: "What is the minimum age requirement to apply for a Student-Driver's Permit in the Philippines?",
      tl: "Ano ang pinakamababang edad na kinakailangan upang mag-apply para sa Student-Driver's Permit sa Pilipinas?",
    },
    options: [
      { id: 'A', en: '16 years old', tl: '16 taong gulang' },
      { id: 'B', en: '17 years old', tl: '17 taong gulang' },
      { id: 'C', en: '18 years old', tl: '18 taong gulang' },
      { id: 'D', en: '21 years old', tl: '21 taong gulang' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'Filipino citizens at least 16 years old may apply for a Student Permit, provided they complete the 15-hour Theoretical Driving Course (TDC) and submit parental/guardian consent if under 18.',
      tl: 'Ang mga Pilipino na hindi bababa sa 16 taong gulang ay maaaring mag-apply ng Student Permit kung natapos ang 15-oras na TDC at may pahintulot ng magulang kung wala pang 18.',
    },
  },
  {
    id: 'pdf-tdc-02',
    codeLabel: 'TDC-02',
    isOfficialPdfCore: true,
    categories: ['tdc', 'signs'],
    domain: 'signs',
    dpwhCode: 'PM-01',
    lawCitation: 'DPWH Highway Safety Design Standards',
    ruleOfThumb: {
      en: 'Solid yellow center line = No overtaking from either side.',
      tl: 'Tuloy-tuloy na dilaw na linya sa gitna = Bawal mag-overtake sa magkabilang panig.',
    },
    visualId: 'double-yellow-line',
    visualCaption: {
      en: 'Pavement Marking: Solid Yellow Center Line',
      tl: 'Guhit sa Kalsada: Tuloy-tuloy na Dilaw na Linya sa Gitna',
    },
    prompt: {
      en: 'What does a solid yellow line on the center of a two-way road mean?',
      tl: 'Ano ang ibig sabihin ng tuloy-tuloy na dilaw na linya sa gitna ng dalawahang daan?',
    },
    options: [
      { id: 'A', en: 'Overtaking is allowed anytime', tl: 'Maaaring mag-overtake anumang oras' },
      { id: 'B', en: 'No overtaking on either side', tl: 'Bawal mag-overtake sa magkabilang panig' },
      { id: 'C', en: 'Overtaking is allowed only at night', tl: 'Maaaring mag-overtake sa gabi lamang' },
      { id: 'D', en: 'Dedicated bicycle lane', tl: 'Eksklusibong daanan ng bisikleta' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'A solid yellow center line prohibits overtaking/passing because sight distance is restricted or road conditions make crossing the centerline hazardous.',
      tl: 'Ipinagbabawal ng tuloy-tuloy na dilaw na linya ang pag-overtake dahil limitado ang tanaw sa unahan at mapanganib ang pagtawid sa kabilang linya.',
    },
  },
  {
    id: 'pdf-tdc-03',
    codeLabel: 'TDC-03',
    isOfficialPdfCore: true,
    categories: ['tdc', 'signs'],
    domain: 'signs',
    lawCitation: 'RA 4136 (Land Transportation and Traffic Code)',
    ruleOfThumb: {
      en: 'Flashing YELLOW = Slow down and proceed with caution. Flashing RED = Full stop first.',
      tl: 'Kumikislap na DILAW = Magmenor at magpatuloy nang may pag-iingat. Kumikislap na PULA = Ganap na huminto.',
    },
    prompt: {
      en: 'When approaching an intersection with a flashing yellow traffic light, what should you do?',
      tl: 'Kapag papalapit sa sangandaan (intersection) na may kumikislap na dilaw na ilaw-trapiko, ano ang dapat mong gawin?',
    },
    options: [
      { id: 'A', en: 'Stop completely and wait for green', tl: 'Huminto nang tuluyan at maghintay ng berde' },
      { id: 'B', en: 'Speed up to clear the intersection', tl: 'Bilisan upang makatawid agad' },
      { id: 'C', en: 'Slow down and proceed with caution', tl: 'Magmenor at magpatuloy nang may pag-iingat' },
      { id: 'D', en: 'Turn right immediately', tl: 'Kumanan kaagad' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'A flashing yellow signal is a warning to reduce speed, check for cross traffic, and proceed through the intersection with caution.',
      tl: 'Ang kumikislap na dilaw na ilaw ay babala upang magmenor, tumingin sa magkabilang panig, at magpatuloy nang may ibayong pag-iingat.',
    },
  },
  {
    id: 'pdf-tdc-04',
    codeLabel: 'TDC-04',
    isOfficialPdfCore: true,
    categories: ['tdc', 'signs'],
    domain: 'signs',
    dpwhCode: 'W1-1',
    lawCitation: 'Philippine Road Signs and Pavement Markings Manual',
    ruleOfThumb: {
      en: 'Warning signs = Upright Equilateral Triangle with red border & white background.',
      tl: 'Warning signs = Nakatayong Tatsulok (Equilateral Triangle) na may pulang gilid.',
    },
    visualId: 'sharp-curve-right',
    visualCaption: {
      en: 'Philippine Warning Sign Shape (Equilateral Triangle, Red Border)',
      tl: 'Hugis ng Babalang Karatula sa Pilipinas (Tatsulok na may Pulang Gilid)',
    },
    prompt: {
      en: 'Which shape is universally used for regulatory warning signs in the Philippines?',
      tl: 'Anong hugis ang karaniwang ginagamit para sa mga babalang karatula (warning signs) sa Pilipinas?',
    },
    options: [
      { id: 'A', en: 'Octagon', tl: 'Octagon (walong sulok)' },
      { id: 'B', en: 'Equilateral Triangle with red border', tl: 'Tatsulok na may pulang gilid' },
      { id: 'C', en: 'Inverted Triangle', tl: 'Baliktad na tatsulok' },
      { id: 'D', en: 'Rectangle', tl: 'Parihaba' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Warning signs alert drivers to upcoming hazards (e.g., sharp curves, slippery roads) and use an upright equilateral triangle with a red border and white background.',
      tl: 'Ang mga warning signs ay gumagamit ng nakatayong tatsulok na may pulang gilid upang magbigay-babala sa panganib sa unahan.',
    },
  },
  {
    id: 'pdf-tdc-05',
    codeLabel: 'TDC-05',
    isOfficialPdfCore: true,
    categories: ['tdc', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'RA 10913 (Anti-Distracted Driving Act)',
    ruleOfThumb: {
      en: 'Holding a phone is prohibited even at red lights — ONLY emergency calls to authorities are exempt.',
      tl: 'Bawal hawakan ang cellphone kahit sa red light — tanging tawag sa awtoridad para sa emergency ang pinapayagan.',
    },
    prompt: {
      en: 'Under the Anti-Distracted Driving Act, when is holding a mobile phone allowed while driving?',
      tl: 'Sa ilalim ng Anti-Distracted Driving Act, kailan pinapayagan ang paghawak ng cellphone habang nagmamaneho?',
    },
    options: [
      { id: 'A', en: 'While stopped at a red traffic light', tl: 'Habang nakahinto sa pulang ilaw-trapiko' },
      { id: 'B', en: 'When making an emergency call to authorities', tl: 'Kapag tumatawag sa awtoridad para sa emergency' },
      { id: 'C', en: 'When traffic is moving below 10 km/h', tl: 'Kapag mabagal ang daloy ng trapiko (mababa sa 10 km/h)' },
      { id: 'D', en: 'While checking GPS maps in your hand', tl: 'Habang hawak ang cellphone para tumingin sa GPS' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'RA 10913 prohibits holding a mobile device even while stopped at a red light. Exceptions apply only for emergency calls to law enforcement, fire, or medical services.',
      tl: 'Bawal gumamit o humawak ng cellphone kahit nakahinto sa red light, maliban kung tumatawag sa pulis, bumbero, o ambulansya para sa emergency.',
    },
  },
  {
    id: 'pdf-tdc-06',
    codeLabel: 'TDC-06',
    isOfficialPdfCore: true,
    categories: ['tdc', 'signs'],
    domain: 'right-of-way',
    dpwhCode: 'ROW-01',
    lawCitation: 'RA 4136, Section 42(a)',
    ruleOfThumb: {
      en: 'Simultaneous arrival at an unmarked intersection: Left yields to the vehicle on the RIGHT.',
      tl: 'Sabay na pagdating sa walang tandang sangandaan: Magbigay-daan ang nasa kaliwa sa sasakyang nasa KANAN.',
    },
    visualId: 'intersection-4way',
    visualCaption: {
      en: 'Unmarked 4-Way Intersection Right-of-Way Scenario',
      tl: 'Sitwasyon ng Right-of-Way sa Walang Tanda na Sangandaan',
    },
    prompt: {
      en: 'At an unmarked intersection where two vehicles arrive at the exact same time from different roads, who has the right-of-way?',
      tl: 'Sa sangandaang walang karatula kung saan sabay na dumating ang dalawang sasakyan mula sa magkaibang kalsada, sino ang may right-of-way?',
    },
    options: [
      { id: 'A', en: 'The faster vehicle', tl: 'Ang mas mabilis na sasakyan' },
      { id: 'B', en: 'The vehicle on the left', tl: 'Ang sasakyan sa kaliwa' },
      { id: 'C', en: 'The vehicle on the right', tl: 'Ang sasakyan sa kanan' },
      { id: 'D', en: 'The larger vehicle', tl: 'Ang mas malaking sasakyan' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'When two vehicles enter an unmarked intersection simultaneously, the driver on the left must yield the right-of-way to the vehicle on the right.',
      tl: 'Kapag sabay na pumasok sa walang tanda na sangandaan, ang drayber sa kaliwa ay dapat magbigay-daan sa sasakyang nasa kanan.',
    },
  },
  {
    id: 'pdf-tdc-07',
    codeLabel: 'TDC-07',
    isOfficialPdfCore: true,
    categories: ['tdc'],
    domain: 'laws-fines',
    lawCitation: 'LTO Administrative Order / RA 4136',
    ruleOfThumb: {
      en: 'Student Permit validity = 1 year; eligible for Non-Pro after holding it for at least 31 days.',
      tl: 'Bisa ng Student Permit = 1 taon; maaaring mag-apply ng Non-Pro pagkalipas ng 31 araw.',
    },
    prompt: {
      en: "What is the standard validity period of a Student-Driver's Permit?",
      tl: "Gaano katagal ang bisa (validity) ng isang Student-Driver's Permit?",
    },
    options: [
      { id: 'A', en: '6 months', tl: '6 na buwan' },
      { id: 'B', en: '1 year', tl: '1 taon' },
      { id: 'C', en: '2 years', tl: '2 taon' },
      { id: 'D', en: '5 years', tl: '5 taon' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: "A Student Permit is valid for 1 year from issuance. You may apply for a Non-Professional Driver's License after holding it for at least 31 days.",
      tl: 'Ang Student Permit ay may bisa ng 1 taon. Maaari kang mag-apply ng Non-Pro license pagkalipas ng hindi bababa sa 31 araw.',
    },
  },
  {
    id: 'pdf-tdc-08',
    codeLabel: 'TDC-08',
    isOfficialPdfCore: true,
    categories: ['tdc'],
    domain: 'vehicle-safety',
    lawCitation: "LTO Filipino Driver's Manual (Defensive Driving)",
    ruleOfThumb: {
      en: 'Dry roads: 2- to 3-second following distance rule (4+ seconds in rain or poor visibility).',
      tl: 'Tuyong kalsada: 2 hanggang 3 segundong agwat (4+ segundo kapag maulan o malabo ang tanaw).',
    },
    prompt: {
      en: 'What is the required following distance rule under normal dry road conditions?',
      tl: 'Ano ang tamang agwat o distansya sa sinusundang sasakyan sa normal at tuyong kalsada?',
    },
    options: [
      { id: 'A', en: 'One-second rule', tl: 'One-second rule' },
      { id: 'B', en: 'Two- to three-second rule', tl: 'Two- to three-second rule' },
      { id: 'C', en: 'Half-car length rule', tl: 'Kalahating haba ng sasakyan' },
      { id: 'D', en: 'Five-meter fixed rule', tl: 'Limang metrong distansya' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Maintain at least a 2- to 3-second time gap behind the vehicle ahead (4 seconds or more in rain or poor visibility) to allow safe braking.',
      tl: 'Panatilihin ang hindi bababa sa 2 hanggang 3 segundong agwat sa sinusundang sasakyan upang magkaroon ng sapat na oras sa pagpreno.',
    },
  },

  // =========================================================================
  // MODULE 2: NON-PROFESSIONAL DL — NPRO-01 to NPRO-08
  // =========================================================================
  {
    id: 'pdf-npro-01',
    codeLabel: 'NPRO-01',
    isOfficialPdfCore: true,
    categories: ['non-prof'],
    domain: 'laws-fines',
    lawCitation: 'RA 4136, Section 35(b)',
    ruleOfThumb: {
      en: 'Open country roads (no blind corners): 80 km/h for passenger cars & motorcycles (50 km/h for trucks/buses).',
      tl: 'Open country roads: 80 km/h para sa pampasaherong kotse at motorsiklo (50 km/h para sa truck at bus).',
    },
    prompt: {
      en: "What is the maximum speed limit on open country roads with no 'blind corners' not closely bordered by habitations?",
      tl: "Ano ang pinakamataas na takdang bilis (speed limit) sa maluluwag na kalsada sa probinsya na walang 'blind corners' at walang kabahayan sa gilid?",
    },
    options: [
      { id: 'A', en: '40 km/h', tl: '40 km/h' },
      { id: 'B', en: '60 km/h', tl: '60 km/h' },
      { id: 'C', en: '80 km/h', tl: '80 km/h' },
      { id: 'D', en: '100 km/h', tl: '100 km/h' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Under RA 4136, passenger cars and motorcycles have a maximum speed limit of 80 km/h on open country roads without blind corners.',
      tl: 'Sa ilalim ng RA 4136, 80 km/h ang pinakamataas na bilis ng pampasaherong kotse at motorsiklo sa open country roads.',
    },
  },
  {
    id: 'pdf-npro-02',
    codeLabel: 'NPRO-02',
    isOfficialPdfCore: true,
    categories: ['non-prof'],
    domain: 'laws-fines',
    lawCitation: 'RA 4136, Section 46(e)',
    ruleOfThumb: {
      en: 'Prohibited parking clearances: 4 meters from fire hydrant, 6 meters from curb intersection.',
      tl: 'Bawal pumarada: sa loob ng 4 na metro mula sa fire hydrant at 6 na metro mula sa kanto ng bangketa.',
    },
    prompt: {
      en: 'Within how many meters of a fire hydrant is parking strictly prohibited?',
      tl: 'Ilang metro mula sa fire hydrant ipinagbabawal ang pagparada (parking)?',
    },
    options: [
      { id: 'A', en: 'Within 2 meters', tl: 'Sa loob ng 2 metro' },
      { id: 'B', en: 'Within 4 meters', tl: 'Sa loob ng 4 na metro' },
      { id: 'C', en: 'Within 6 meters', tl: 'Sa loob ng 6 na metro' },
      { id: 'D', en: 'Within 10 meters', tl: 'Sa loob ng 10 metro' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Parking is prohibited within 4 meters of a fire hydrant and within 6 meters of the intersection of curb lines.',
      tl: 'Bawal pumarada sa loob ng 4 na metro mula sa fire hydrant at 6 na metro mula sa kanto ng bangketa.',
    },
  },
  {
    id: 'pdf-npro-03',
    codeLabel: 'NPRO-03',
    isOfficialPdfCore: true,
    categories: ['non-prof'],
    domain: 'laws-fines',
    lawCitation: 'RA 10586 (Anti-Drunk and Drugged Driving Act)',
    ruleOfThumb: {
      en: 'BAC Limit: 0.05% for Non-Pro private car drivers; strict 0.00% for Pro/PUV/trucks/motorcycles.',
      tl: 'Limitasyon ng BAC: 0.05% para sa Non-Pro drivers; mahigpit na 0.00% para sa Pro/PUV drivers.',
    },
    prompt: {
      en: 'What is the Blood Alcohol Concentration (BAC) limit for Non-Professional drivers under the Anti-Drunk and Drugged Driving Act?',
      tl: 'Ano ang limitasyon sa Blood Alcohol Concentration (BAC) para sa mga Non-Professional na drayber?',
    },
    options: [
      { id: 'A', en: '0.00%', tl: '0.00%' },
      { id: 'B', en: '0.05%', tl: '0.05%' },
      { id: 'C', en: '0.08%', tl: '0.08%' },
      { id: 'D', en: '0.10%', tl: '0.10%' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'For Non-Pro drivers (private vehicles), a BAC of 0.05% or higher constitutes driving under the influence. For Pro/PUV drivers, the limit is 0.00%.',
      tl: 'Para sa Non-Pro drivers, ang 0.05% BAC o pataas ay paglabag sa RA 10586. Para sa Pro/PUV drivers, 0.00% ang limitasyon.',
    },
  },
  {
    id: 'pdf-npro-04',
    codeLabel: 'NPRO-04',
    isOfficialPdfCore: true,
    categories: ['non-prof'],
    domain: 'right-of-way',
    lawCitation: 'RA 4136, Section 49',
    ruleOfThumb: {
      en: 'Approaching emergency vehicle with sirens: Pull over to the RIGHT edge and stop until it passes.',
      tl: 'Papalapit na emergency vehicle: Gumilid sa KANANG bahagi ng kalsada at huminto hanggang makalampas.',
    },
    prompt: {
      en: 'What should you do when an emergency vehicle (ambulance/fire truck) approaches from behind with sirens and flashing lights on?',
      tl: 'Ano ang dapat gawin kapag may papalapit na emergency vehicle (ambulansya/bumbero) mula sa likuran na nakabukas ang sirena at ilaw?',
    },
    options: [
      { id: 'A', en: 'Stop immediately in the middle of your lane', tl: 'Huminto agad sa gitna ng iyong linya' },
      { id: 'B', en: 'Pull over to the right edge of the road and stop', tl: 'Gumilid sa kanang bahagi ng kalsada at huminto' },
      { id: 'C', en: "Speed up so you don't block it", tl: 'Bilisan upang hindi ito maharangan' },
      { id: 'D', en: 'Follow closely behind it to beat traffic', tl: 'Sumunod nang malapit sa likod nito' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Drivers must yield the right-of-way by safely pulling over as close as possible to the right-hand curb/edge of the road and stopping until the emergency vehicle passes.',
      tl: 'Dapat magbigay-daan ang drayber sa pamamagitan ng pagtabi sa kanang gilid ng kalsada at paghinto hanggang makalampas ang emergency vehicle.',
    },
  },
  {
    id: 'pdf-npro-05',
    codeLabel: 'NPRO-05',
    isOfficialPdfCore: true,
    categories: ['non-prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'RA 11229 (Child Safety in Motor Vehicles Act)',
    ruleOfThumb: {
      en: "Children 12 years old and below cannot sit in front unless they are at least 4'11\" (150 cm) tall.",
      tl: "Bawal sa harap ang batang 12 taong gulang pababa maliban kung ang taas ay hindi bababa sa 4'11\" (150 cm).",
    },
    prompt: {
      en: 'Under the Child Safety in Motor Vehicles Act, children of what age and below are prohibited from sitting in the front passenger seat?',
      tl: 'Sa ilalim ng Child Safety in Motor Vehicles Act, ilang taong gulang pababa ang bawal paupuin sa harapan ng sasakyan?',
    },
    options: [
      { id: 'A', en: '7 years old and below', tl: '7 taong gulang pababa' },
      { id: 'B', en: '10 years old and below', tl: '10 taong gulang pababa' },
      { id: 'C', en: '12 years old and below', tl: '12 taong gulang pababa' },
      { id: 'D', en: '15 years old and below', tl: '15 taong gulang pababa' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Children 12 years old and below must sit in the rear seat and use an appropriate child restraint system unless they are at least 4\'11" (150 cm) tall.',
      tl: 'Ang batang 12 taong gulang pababa ay dapat nakaupo sa likuran at may child car seat, maliban kung ang taas niya ay hindi bababa sa 4\'11" (150 cm).',
    },
  },
  {
    id: 'pdf-npro-06',
    codeLabel: 'NPRO-06',
    isOfficialPdfCore: true,
    categories: ['non-prof'],
    domain: 'vehicle-safety',
    lawCitation: "LTO Filipino Driver's Manual",
    ruleOfThumb: {
      en: 'Steep downhill: Shift to a LOWER gear for engine braking. Never coast in Neutral.',
      tl: 'Matarik na lusong: Gumamit ng mas mababang gear (engine braking). Bawal at mapanganib ang mag-Neutral.',
    },
    prompt: {
      en: 'When driving down a steep hill, what is the safest gear technique to use?',
      tl: 'Kapag bumababa sa matarik na kalsada, ano ang pinakaligtas na paraan ng paggamit ng kambyo (gear)?',
    },
    options: [
      { id: 'A', en: 'Shift to Neutral to save fuel', tl: 'Ilagay sa Neutral upang makatipid sa gasolina' },
      { id: 'B', en: 'Shift to a lower gear for engine braking', tl: 'Mag-shift sa mas mababang gear (engine braking)' },
      { id: 'C', en: 'Keep your foot continuously on the clutch', tl: 'Nakatapak nang tuloy-tuloy sa clutch' },
      { id: 'D', en: 'Use high gear and ride the foot brake', tl: 'Gumamit ng high gear at tuloy-tuloy na apak sa preno' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Shifting to a lower gear uses engine compression to control speed and prevents brake fade/overheating. Coasting in Neutral is dangerous and illegal.',
      tl: 'Ang pagbaba sa mababang gear ay gumagamit ng engine braking upang hindi mag-overheat ang preno. Mapanganib at bawal ang mag-Neutral pababa.',
    },
  },
  {
    id: 'pdf-npro-07',
    codeLabel: 'NPRO-07',
    isOfficialPdfCore: true,
    categories: ['non-prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'PM-02',
    lawCitation: 'DPWH Pavement Markings Manual',
    ruleOfThumb: {
      en: 'Broken line side = May overtake when safe. Solid yellow side = Prohibited from crossing.',
      tl: 'Panig ng putol-putol na linya = Maaaring mag-overtake kung ligtas; panig ng solid na dilaw = Bawal tumawid.',
    },
    visualId: 'double-yellow-line',
    visualCaption: {
      en: 'DPWH Centerline Passing Restriction Reference',
      tl: 'Sanggunian ng Guhit sa Gitna ng Kalsada (DPWH)',
    },
    prompt: {
      en: 'What does a double solid yellow line with a broken white line in between or on one side indicate?',
      tl: 'Ano ang ipinahihiwatig ng dobleng solid na dilaw na linya na may putol-putol na linya sa isang gilid?',
    },
    options: [
      { id: 'A', en: 'Passing is allowed only from the side with the broken line', tl: 'Maaaring mag-overtake mula sa panig na may putol-putol na linya' },
      { id: 'B', en: 'Passing is allowed on both sides', tl: 'Maaaring mag-overtake sa magkabilang panig' },
      { id: 'C', en: 'One-way street ahead', tl: 'One-way street sa unahan' },
      { id: 'D', en: 'Bus lane only', tl: 'Linya para sa bus lamang' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'Traffic on the side of the broken line may overtake when safe; traffic on the side of the solid yellow line is prohibited from crossing.',
      tl: 'Ang sasakyang nasa panig ng putol-putol na linya ay maaaring mag-overtake kung ligtas; bawal tumawid ang nasa panig ng solid na dilaw na linya.',
    },
  },
  {
    id: 'pdf-npro-08',
    codeLabel: 'NPRO-08',
    isOfficialPdfCore: true,
    categories: ['non-prof'],
    domain: 'vehicle-safety',
    lawCitation: 'LTO Defensive Driving Guidelines',
    ruleOfThumb: {
      en: 'Downhill parking with a curb: Turn front wheels TOWARD the curb (to the right).',
      tl: 'Pagparada pababa na may bangketa: Ipihit ang gulong sa harap PATUNGO sa bangketa (pakanan).',
    },
    prompt: {
      en: 'When parking facing downhill on a road with a curb, which way should you turn your front wheels?',
      tl: 'Kapag pumaparada nang nakaharap pababa sa kalsadang may bangketa (curb), saan dapat nakapihit ang gulong sa harap?',
    },
    options: [
      { id: 'A', en: 'Away from the curb (to the left)', tl: 'Palayo sa bangketa (pakaliwa)' },
      { id: 'B', en: 'Toward the curb (to the right)', tl: 'Patungo sa bangketa (pakanan)' },
      { id: 'C', en: 'Straight ahead', tl: 'Nakadiretso lamang' },
      { id: 'D', en: 'Any direction as long as handbrake is on', tl: 'Kahit saan basta nakataas ang handbrake' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Turning the wheels toward the curb ensures that if the brakes fail, the vehicle rolls gently into the curb rather than into traffic.',
      tl: 'Ipihit ang gulong patungo sa bangketa upang kung bumigay ang preno, sasandal ang gulong sa bangketa at hindi gugulong sa gitna ng kalsada.',
    },
  },

  // =========================================================================
  // MODULE 3: ADDING A DL CODE (2W->4W / B->A) — ADD-01 to ADD-06
  // =========================================================================
  {
    id: 'pdf-add-01',
    codeLabel: 'ADD-01',
    isOfficialPdfCore: true,
    categories: ['add-code'],
    transition: 'A-to-B',
    domain: 'vehicle-safety',
    lawCitation: 'LTO DL Code B Practical & Theoretical Standards',
    ruleOfThumb: {
      en: '4-wheel A-, B-, C-pillars and rear quarters create large blind zones — always do a shoulder check.',
      tl: 'May malalaking blind zone ang A-, B-, C-pillars at likuran ng kotse — laging mag-shoulder check.',
    },
    prompt: {
      en: 'When transitioning from a 2-wheel motorcycle (Code A) to a 4-wheel light vehicle (Code B), how does your blind spot profile change?',
      tl: 'Kapag lumilipat mula sa 2-wheel motorcycle (Code A) patungo sa 4-wheel vehicle (Code B), paano nagbabago ang iyong blind spots?',
    },
    options: [
      { id: 'A', en: 'Blind spots disappear because of three mirrors', tl: 'Nawawala ang blind spots dahil sa tatlong salamin' },
      {
        id: 'B',
        en: 'A-, B-, and C-pillars plus rear quarters create large blind zones requiring shoulder checks',
        tl: 'Ang A-, B-, at C-pillars at likurang bahagi ay lumilikha ng malalaking blind zones kaya kailangan ng shoulder check',
      },
      { id: 'C', en: 'Only the front bumper has a blind spot', tl: 'Ang harapang bumper lamang ang may blind spot' },
      { id: 'D', en: 'Side mirrors cover 360 degrees around the car', tl: 'Sakop ng side mirrors ang buong 360 degrees ng kotse' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Unlike motorcycles where head turns give unobstructed views, 4-wheel vehicles have roof pillars (A/B/C) and rear-quarter blind spots that mirrors alone cannot cover.',
      tl: 'Hindi tulad ng motorsiklo, ang 4-wheel vehicle ay may roof pillars at rear-quarter blind spots na hindi nakikita sa salamin kaya dapat lumingon (shoulder check).',
    },
  },
  {
    id: 'pdf-add-02',
    codeLabel: 'ADD-02',
    isOfficialPdfCore: true,
    categories: ['add-code'],
    transition: 'A-to-B',
    domain: 'laws-fines',
    lawCitation: 'LTO Memorandum Circular on DL Codes & PDC',
    ruleOfThumb: {
      en: 'Adding a Non-Pro DL code (e.g., Code A to B): NO waiting period — just complete the 8-hour PDC for Code B.',
      tl: 'Pagdagdag ng Non-Pro DL code (Code A to B): Walang waiting period — tapusin ang 8-oras na PDC para sa Code B.',
    },
    prompt: {
      en: 'What is the minimum holding period of a Non-Professional DL (Code A) before you can apply to add DL Code B (4-wheels)?',
      tl: 'Gaano katagal dapat hawak ang Non-Professional DL (Code A) bago makapag-apply upang magdagdag ng DL Code B (4-wheels)?',
    },
    options: [
      {
        id: 'A',
        en: 'No minimum waiting period (just complete PDC for Code B)',
        tl: 'Walang minimum waiting period (tapusin lamang ang PDC para sa Code B)',
      },
      { id: 'B', en: '6 months', tl: '6 na buwan' },
      { id: 'C', en: '1 year', tl: '1 taon' },
      { id: 'D', en: '2 years', tl: '2 taon' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'To add a Non-Pro DL code (e.g., Code A to B), no waiting period is required once you hold a valid Non-Pro license, provided you complete the 8-hour Practical Driving Course (PDC) for Code B and pass the LTO exams.',
      tl: 'Walang waiting period sa pagdagdag ng Non-Pro DL code (Code A to B); kailangan lamang tapusin ang 8-oras na PDC para sa Code B at ipasa ang LTO exam.',
    },
  },
  {
    id: 'pdf-add-03',
    codeLabel: 'ADD-03',
    isOfficialPdfCore: true,
    categories: ['add-code'],
    transition: 'A-to-B',
    domain: 'right-of-way',
    lawCitation: 'LTO Defensive Driving & Road Sharing Rules',
    ruleOfThumb: {
      en: 'Close the gap near the right curb before turning right so motorcycles/cyclists cannot filter into your blind spot.',
      tl: 'Lumapit sa kanang bangketa bago kumanan upang maiwasan ang pagsingit ng motorsiklo o bisikleta sa kanang blind spot.',
    },
    prompt: {
      en: 'When making a right turn in a 4-wheel vehicle compared to a motorcycle, why must you position closer to the right curb before turning?',
      tl: 'Kapag kakanan gamit ang 4-wheel vehicle kumpara sa motorsiklo, bakit kailangang pumwesto nang mas malapit sa kanang bangketa bago lumiko?',
    },
    options: [
      {
        id: 'A',
        en: 'To prevent motorcycles/cyclists from squeezing into your blind right side',
        tl: 'Upang maiwasang sumingit ang mga motorsiklo o bisikleta sa kanang blind spot',
      },
      { id: 'B', en: 'To make a wider swing into the oncoming lane', tl: 'Upang makabwelo nang malapad sa kabilang linya' },
      { id: 'C', en: 'Because 4-wheel vehicles cannot turn sharply', tl: 'Dahil hindi kayang lumiko nang matalim ng 4-wheel vehicle' },
      { id: 'D', en: 'To block pedestrians from crossing', tl: 'Upang harangan ang mga tumatawid' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'Closing the gap near the right curb (after checking mirrors and blind spots) prevents two-wheelers from filtering up your right side as you turn across their path.',
      tl: 'Ang paglapit sa kanang bangketa bago kumanan ay pumipigil sa pagsingit ng motorsiklo sa iyong kanang blind spot habang ikaw ay lumiliko.',
    },
  },
  {
    id: 'pdf-add-04',
    codeLabel: 'ADD-04',
    isOfficialPdfCore: true,
    categories: ['add-code', 'signs'],
    transition: 'B-to-A',
    domain: 'laws-fines',
    dpwhCode: 'R2-5',
    lawCitation: 'DOTC Department Order No. 2007-38 / TRB Rules',
    ruleOfThumb: {
      en: 'Philippine Expressways (NLEX, SLEX, etc.): Minimum 400cc motorcycle displacement required.',
      tl: 'Expressway sa Pilipinas (NLEX, SLEX): 400cc pataas lamang na motorsiklo ang pinapayagan.',
    },
    visualId: 'no-motorcycles',
    visualCaption: {
      en: 'Regulatory Sign: Sub-400cc Motorcycles Prohibited on Expressways',
      tl: 'Senyas Regulatory: Bawal ang Motorsiklong Mababa sa 400cc sa Expressway',
    },
    prompt: {
      en: 'If you hold a Code B (4-wheel) license and add Code A (2-wheel motorcycle), what is the minimum engine displacement allowed on Philippine expressways (e.g., NLEX, SLEX)?',
      tl: 'Kung may Code B ka at nagdagdag ng Code A (motorsiklo), ano ang pinakamababang engine displacement na pinapayagan sa mga expressway (hal. NLEX, SLEX)?',
    },
    options: [
      { id: 'A', en: '150cc', tl: '150cc' },
      { id: 'B', en: '250cc', tl: '250cc' },
      { id: 'C', en: '400cc', tl: '400cc' },
      { id: 'D', en: '600cc', tl: '600cc' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Only motorcycles with an engine displacement of 400cc and above are legally permitted to enter limited-access expressways in the Philippines.',
      tl: 'Mga motorsiklong may engine displacement na 400cc pataas lamang ang pinapayagang pumasok sa mga expressway sa Pilipinas.',
    },
  },
  {
    id: 'pdf-add-05',
    codeLabel: 'ADD-05',
    isOfficialPdfCore: true,
    categories: ['add-code'],
    transition: 'A-to-B',
    domain: 'laws-fines',
    lawCitation: 'RA 8750 (Seat Belts Use Act of 1999)',
    ruleOfThumb: {
      en: 'RA 8750 requires seat belts for driver, front passenger, AND rear passengers (where fitted).',
      tl: 'Iniuutos ng RA 8750 ang seat belt para sa drayber, pasahero sa harap, AT mga pasahero sa likod.',
    },
    prompt: {
      en: 'Under the Mandatory Seat Belt Use Act, who is required to wear seat belts in a 4-wheel passenger vehicle (Code B)?',
      tl: 'Sa ilalim ng Seat Belt Law, sino ang kinakailangang magsuot ng seat belt sa loob ng 4-wheel passenger vehicle (Code B)?',
    },
    options: [
      { id: 'A', en: 'Driver only', tl: 'Drayber lamang' },
      { id: 'B', en: 'Driver and front seat passenger only', tl: 'Drayber at pasahero sa harap lamang' },
      {
        id: 'C',
        en: 'Driver, front passenger, and rear passengers (where fitted)',
        tl: 'Drayber, pasahero sa harap, at mga pasahero sa likod',
      },
      { id: 'D', en: 'Only on expressways', tl: 'Sa mga expressway lamang' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'RA 8750 mandates seat belt use for the driver, front-seat passengers, and back-seat passengers in private and public motor vehicles.',
      tl: 'Iniuutos ng RA 8750 ang pagsusuot ng seat belt ng drayber, pasahero sa harap, at maging ng mga pasahero sa likuran ng sasakyan.',
    },
  },
  {
    id: 'pdf-add-06',
    codeLabel: 'ADD-06',
    isOfficialPdfCore: true,
    categories: ['add-code'],
    transition: 'A-to-B',
    domain: 'laws-fines',
    lawCitation: "LTO Revised Driver's License Classification (RA 10930)",
    ruleOfThumb: {
      en: 'DL Code B = Passenger vehicles up to 8 seats, GVW <= 5,000 kg (Code B1 = 9+ seats; B2 = light goods <= 3,500 kg).',
      tl: 'DL Code B = Hanggang 8 upuan, GVW <= 5,000 kg (Code B1 = 9+ upuan; B2 = light goods <= 3,500 kg).',
    },
    prompt: {
      en: "What does DL Code 'B' specifically authorize you to drive?",
      tl: "Ano ang partikular na sasakyang pinapayagang imaneho ng may DL Code 'B'?",
    },
    options: [
      { id: 'A', en: 'Motorcycles and tricycles only', tl: 'Motorsiklo at traysikel lamang' },
      {
        id: 'B',
        en: 'Passenger vehicles up to 8 seats and Gross Vehicle Weight (GVW) not exceeding 5,000 kg',
        tl: 'Pampasaherong sasakyan hanggang 8 upuan at GVW na hindi hihigit sa 5,000 kg',
      },
      { id: 'C', en: 'Passenger vans with 9 to 15 seats', tl: 'Pampasaherong van na may 9 hanggang 15 upuan' },
      { id: 'D', en: 'Heavy cargo trucks above 5,000 kg', tl: 'Malalaking cargo truck na lampas 5,000 kg' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'DL Code B covers M1 vehicles (up to 8 passenger seats, GVW ≤ 5,000 kg). Code B1 covers 9+ seats (up to 5,000 kg), and Code B2 covers light goods vehicles (≤ 3,500 kg GVW).',
      tl: 'Ang DL Code B ay para sa sasakyang hanggang 8 upuan at GVW ≤ 5,000 kg. Ang Code B1 ay para sa 9+ upuan (hanggang 5,000 kg) at Code B2 para sa light goods vehicles.',
    },
  },

  // =========================================================================
  // MODULE 4: PROFESSIONAL DL (PUV / Heavy) — PRO-01 to PRO-06
  // =========================================================================
  {
    id: 'pdf-pro-01',
    codeLabel: 'PRO-01',
    isOfficialPdfCore: true,
    categories: ['prof'],
    domain: 'laws-fines',
    lawCitation: 'RA 10586, Section 5',
    ruleOfThumb: {
      en: 'Professional / PUV / Truck / Bus / Motorcycle drivers: Strict 0.00% (Zero Tolerance) BAC limit.',
      tl: 'Mga drayber ng PUV, truck, bus, at motorsiklo: Mahigpit na 0.00% BAC limit.',
    },
    prompt: {
      en: 'What is the Blood Alcohol Concentration (BAC) limit for Professional drivers operating Public Utility Vehicles (PUVs) or heavy trucks?',
      tl: 'Ano ang pinapayagang Blood Alcohol Concentration (BAC) para sa mga Professional driver na nagmamaneho ng PUV o malalaking truck?',
    },
    options: [
      { id: 'A', en: '0.00% (Zero tolerance)', tl: '0.00% (Zero tolerance)' },
      { id: 'B', en: '0.02%', tl: '0.02%' },
      { id: 'C', en: '0.05%', tl: '0.05%' },
      { id: 'D', en: '0.08%', tl: '0.08%' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'Drivers of trucks, buses, motorcycles, and public utility vehicles are subject to a strict 0.00% BAC limit—any trace of alcohol is a violation.',
      tl: 'Ang mga drayber ng truck, bus, motorsiklo, at PUV ay sakop ng 0.00% BAC limit—anumang bakas ng alak ay paglabag sa batas.',
    },
  },
  {
    id: 'pdf-pro-02',
    codeLabel: 'PRO-02',
    isOfficialPdfCore: true,
    categories: ['prof', 'add-code'],
    transition: 'B-to-C',
    domain: 'vehicle-safety',
    lawCitation: 'LOI 229 / LTO Memorandum Circular',
    ruleOfThumb: {
      en: 'Two triangular EWDs: Place at least 4 meters in FRONT and 4 meters BEHIND a stalled vehicle.',
      tl: 'Dalawang EWD: Ilagay nang hindi bababa sa 4 na metro sa HARAP at 4 na metro sa LIKOD ng nasiraang sasakyan.',
    },
    prompt: {
      en: 'When a heavy vehicle or PUV stalls on a highway at night, where must the two Early Warning Devices (EWDs) be placed?',
      tl: 'Kapag nasiraan ang malaking sasakyan o PUV sa highway sa gabi, saan dapat ilagay ang dalawang Early Warning Device (EWD)?',
    },
    options: [
      { id: 'A', en: '1 meter in front and 1 meter behind', tl: '1 metro sa harap at 1 metro sa likod' },
      {
        id: 'B',
        en: 'At least 4 meters behind and 4 meters in front of the vehicle',
        tl: 'Hindi bababa sa 4 na metro sa likod at 4 na metro sa harap ng sasakyan',
      },
      { id: 'C', en: 'Both placed directly on the roof of the vehicle', tl: 'Parehong nakapatong sa bubong ng sasakyan' },
      { id: 'D', en: '50 meters behind only', tl: '50 metro sa likuran lamang' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Reflectorized triangular EWDs must be placed at least 4 meters to the front and 4 meters to the rear of a stalled motor vehicle.',
      tl: 'Ang dalawang EWD ay dapat ilagay nang hindi bababa sa 4 na metro sa harap at 4 na metro sa likod ng nasiraang sasakyan.',
    },
  },
  {
    id: 'pdf-pro-03',
    codeLabel: 'PRO-03',
    isOfficialPdfCore: true,
    categories: ['prof', 'add-code'],
    transition: 'B-to-C',
    domain: 'laws-fines',
    lawCitation: 'RA 4136, Section 35(b)',
    ruleOfThumb: {
      en: 'Open country roads speed limit: 50 km/h for trucks & buses (vs 80 km/h for cars).',
      tl: 'Speed limit sa open country roads: 50 km/h para sa mga truck at bus (habang 80 km/h sa mga kotse).',
    },
    prompt: {
      en: 'What is the maximum speed limit for trucks and buses on open country roads without blind corners?',
      tl: 'Ano ang pinakamataas na takdang bilis (speed limit) para sa mga truck at bus sa maluluwag na kalsada sa probinsya?',
    },
    options: [
      { id: 'A', en: '30 km/h', tl: '30 km/h' },
      { id: 'B', en: '50 km/h', tl: '50 km/h' },
      { id: 'C', en: '80 km/h', tl: '80 km/h' },
      { id: 'D', en: '100 km/h', tl: '100 km/h' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'While cars are allowed 80 km/h on open country roads, motor trucks and buses are restricted to a maximum of 50 km/h.',
      tl: 'Habang 80 km/h ang pinapayagan sa mga kotse, ang mga truck at bus ay hanggang 50 km/h lamang sa open country roads.',
    },
  },
  {
    id: 'pdf-pro-04',
    codeLabel: 'PRO-04',
    isOfficialPdfCore: true,
    categories: ['prof', 'add-code'],
    transition: 'B-to-C',
    domain: 'vehicle-safety',
    lawCitation: 'RA 4136, Section 45',
    ruleOfThumb: {
      en: 'Cargo projecting >1 meter past rear: Red flag (30x30 cm) by day + red light visible 100m at night.',
      tl: 'Kargang lampas 1 metro sa likod: Pulang bandera (30x30 cm) sa araw at pulang ilaw na kita mula 100m sa gabi.',
    },
    prompt: {
      en: 'When a cargo load extends more than 1 meter beyond the rear bed of a truck, what must be attached to the end of the projecting load?',
      tl: 'Kapag ang kargamento ay lumagpas nang higit sa 1 metro sa likuran ng truck, ano ang dapat ikabit sa dulo nito?',
    },
    options: [
      { id: 'A', en: 'A white cloth at all times', tl: 'Puting tela sa lahat ng oras' },
      {
        id: 'B',
        en: 'A red flag (at least 30x30 cm) by day and a red light visible from 100m at night',
        tl: 'Pulang bandera (30x30 cm) sa araw at pulang ilaw na kita mula 100m sa gabi',
      },
      { id: 'C', en: 'A yellow blinking strobe light', tl: 'Dilaw na kumikislap na ilaw' },
      { id: 'D', en: 'Nothing is required if tied securely', tl: 'Walang kailangan basta nakatali nang maayos' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Projecting loads extending over 1 meter past the rear require a red flag during daytime and a red light visible at least 100 meters away from sunset to sunrise.',
      tl: 'Ang kargang lampas nang 1 metro sa likod ay dapat lagyan ng pulang bandera sa araw at pulang ilaw na kita mula 100 metro sa gabi.',
    },
  },
  {
    id: 'pdf-pro-05',
    codeLabel: 'PRO-05',
    isOfficialPdfCore: true,
    categories: ['prof', 'add-code'],
    transition: 'B-to-C',
    domain: 'laws-fines',
    lawCitation: 'LTO Revised DL Code Classification',
    ruleOfThumb: {
      en: 'Code D = Passenger buses (>8 seats, GVW > 5,000 kg). Code C = Heavy cargo trucks (>3,500 kg GVW).',
      tl: 'Code D = Pampasaherong bus (>8 upuan, GVW > 5,000 kg). Code C = Malalaking cargo truck (>3,500 kg GVW).',
    },
    prompt: {
      en: 'Which DL Code is required to operate a passenger bus with more than 8 seats and a Gross Vehicle Weight exceeding 5,000 kg?',
      tl: 'Anong DL Code ang kailangan upang magmaneho ng pampasaherong bus na may higit sa 8 upuan at GVW na lampas sa 5,000 kg?',
    },
    options: [
      { id: 'A', en: 'Code B1', tl: 'Code B1' },
      { id: 'B', en: 'Code C', tl: 'Code C' },
      { id: 'C', en: 'Code D', tl: 'Code D' },
      { id: 'D', en: 'Code BE', tl: 'Code BE' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Code D authorizes driving heavy passenger vehicles (buses) with >8 seats and GVW > 5,000 kg. Code C is for heavy goods/cargo vehicles (>3,500 kg GVW).',
      tl: 'Ang Code D ay para sa malalaking pampasaherong bus (>8 upuan, GVW > 5,000 kg), samantalang ang Code C ay para sa malalaking cargo truck.',
    },
  },
  {
    id: 'pdf-pro-06',
    codeLabel: 'PRO-06',
    isOfficialPdfCore: true,
    categories: ['prof', 'signs', 'add-code'],
    transition: 'B-to-C',
    domain: 'right-of-way',
    dpwhCode: 'W6-4',
    lawCitation: 'RA 4136 / LTO PUV Safety Regulations',
    ruleOfThumb: {
      en: 'PUVs & school buses at railroad crossings: Full stop 1.5–5m from rail, look & listen, cross in low gear without shifting.',
      tl: 'PUV at school bus sa riles: Huminto nang 1.5–5 metro mula sa riles, tumingin at makinig, at tumawid nang nasa mababang gear.',
    },
    visualId: 'railroad-crossing',
    visualCaption: {
      en: 'Warning Sign: Railroad Grade Crossing Ahead (W6-4)',
      tl: 'Babalang Senyas: Tawiran ng Tren sa Unahan (W6-4)',
    },
    prompt: {
      en: 'Before crossing a railroad grade crossing, what is mandatory for drivers of Public Utility Vehicles (buses/jeepneys) and school buses?',
      tl: 'Bago tumawid sa riles ng tren (railroad crossing), ano ang sapilitang dapat gawin ng mga drayber ng PUV (bus/jeepney) at school bus?',
    },
    options: [
      { id: 'A', en: 'Honk twice and accelerate across', tl: 'Bumusina nang dalawang beses at bilisan ang pagtawid' },
      {
        id: 'B',
        en: 'Stop within 1.5 to 5 meters of the nearest rail, look and listen, and cross in low gear without shifting',
        tl: 'Huminto sa layong 1.5 hanggang 5 metro mula sa riles, tumingin at makinig, at tumawid nang hindi nagpapalit ng gear',
      },
      { id: 'C', en: 'Flash headlights and maintain cruising speed', tl: 'Mag-flash ng headlight at panatilihin ang bilis' },
      { id: 'D', en: 'Stop only if the crossing barrier is down', tl: 'Huminto lamang kung nakababa ang harang' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'PUVs and school buses must always come to a complete stop before railroad tracks, verify no train is approaching, and cross in a low gear without shifting on the tracks.',
      tl: 'Ang mga PUV at school bus ay dapat palaging huminto nang tuluyan bago tumawid sa riles at dumaan nang nasa mababang gear.',
    },
  },

  // =========================================================================
  // MODULE 5: CDE LICENSE RENEWAL — CDE-01 to CDE-05
  // =========================================================================
  {
    id: 'pdf-cde-01',
    codeLabel: 'CDE-01',
    isOfficialPdfCore: true,
    categories: ['cde'],
    domain: 'laws-fines',
    lawCitation: "RA 10930 (10-Year Driver's License Validity Law)",
    ruleOfThumb: {
      en: '0 demerit points (zero violations) = 10-year renewal; 1+ demerit points = 5-year renewal.',
      tl: '0 demerit points (walang paglabag) = 10-taong lisensya; may paglabag = 5-taong lisensya.',
    },
    prompt: {
      en: "Under RA 10930, how can a driver qualify for a 10-year validity driver's license upon renewal?",
      tl: 'Sa ilalim ng RA 10930, paano magiging kwalipikado ang isang drayber para sa 10-taong bisa ng lisensya sa pag-renew?',
    },
    options: [
      { id: 'A', en: 'Pay double the renewal fee', tl: 'Magbayad ng dobleng renewal fee' },
      {
        id: 'B',
        en: 'Have zero traffic violations (0 demerit points) during the preceding validity period',
        tl: 'Walang naitalang traffic violation (0 demerit points) sa nakaraang bisa ng lisensya',
      },
      { id: 'C', en: 'Hold a Professional license for at least 2 years', tl: 'May hawak na Professional license nang hindi bababa sa 2 taon' },
      { id: 'D', en: 'Complete a 15-hour TDC again', tl: 'Ulitin ang 15-oras na TDC' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Drivers with zero recorded traffic violations (0 demerit points) are rewarded with a 10-year license upon renewal. Those with at least 1 demerit point receive a 5-year license.',
      tl: 'Ang mga drayber na walang traffic violation (0 demerit points) ay makakakuha ng 10-year license; ang may violation ay 5-year license lamang.',
    },
  },
  {
    id: 'pdf-cde-02',
    codeLabel: 'CDE-02',
    isOfficialPdfCore: true,
    categories: ['cde'],
    domain: 'laws-fines',
    lawCitation: 'LTO Memorandum Circular No. 2021-2284 (CDE)',
    ruleOfThumb: {
      en: 'LTMS CDE Online Validation Exam: 25 items, untimed, minimum 13 out of 25 (50%) to pass.',
      tl: 'LTMS CDE Online Validation Exam: 25 tanong, walang oras, hindi bababa sa 13 sa 25 (50%) upang pumasa.',
    },
    prompt: {
      en: "What is the minimum passing score for the Comprehensive Driver's Education (CDE) Online Validation Exam?",
      tl: "Ano ang pinakamababang pasadong iskor sa Comprehensive Driver's Education (CDE) Online Validation Exam?",
    },
    options: [
      { id: 'A', en: '10 out of 25 (40%)', tl: '10 sa 25 (40%)' },
      { id: 'B', en: '13 out of 25 (50%)', tl: '13 sa 25 (50%)' },
      { id: 'C', en: '15 out of 25 (60%)', tl: '15 sa 25 (60%)' },
      { id: 'D', en: '20 out of 25 (80%)', tl: '20 sa 25 (80%)' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'The CDE validation exam consists of 25 multiple-choice questions on the LTMS portal, requiring at least 13 correct answers (50%) to generate the CDE certificate.',
      tl: 'Ang CDE exam sa LTMS portal ay may 25 tanong at kailangan ng hindi bababa sa 13 tamang sagot (50%) upang makuha ang CDE certificate.',
    },
  },
  {
    id: 'pdf-cde-03',
    codeLabel: 'CDE-03',
    isOfficialPdfCore: true,
    categories: ['cde'],
    domain: 'laws-fines',
    lawCitation: 'LTO Demerit Point System (IRR of RA 10930)',
    ruleOfThumb: {
      en: 'Demerit Point Brackets: Grave = 5 pts, Less Grave = 3 pts, Light = 1 pt; 40 pts = Revocation.',
      tl: 'Mga Antas ng Demerit Points: Grave = 5 pts, Less Grave = 3 pts, Light = 1 pt; 40 pts = Pagbawi ng lisensya.',
    },
    prompt: {
      en: "How many demerit points are imposed for 'Grave Violations' such as driving under the influence of alcohol/drugs or colorum operation?",
      tl: "Ilang demerit points ang ipinapataw para sa mga 'Grave Violations' tulad ng pagmamaneho nang lasing o colorum operation?",
    },
    options: [
      { id: 'A', en: '1 demerit point', tl: '1 demerit point' },
      { id: 'B', en: '3 demerit points', tl: '3 demerit points' },
      { id: 'C', en: '5 demerit points', tl: '5 demerit points' },
      { id: 'D', en: '10 demerit points', tl: '10 demerit points' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Violations are categorized into Grave (5 points), Less Grave (3 points), and Light (1 point). Accumulating 40 demerit points leads to license revocation.',
      tl: 'Nahahati ang paglabag sa Grave (5 points), Less Grave (3 points), at Light (1 point). Ang 40 demerit points ay magreresulta sa pagbawi ng lisensya.',
    },
  },
  {
    id: 'pdf-cde-04',
    codeLabel: 'CDE-04',
    isOfficialPdfCore: true,
    categories: ['cde'],
    domain: 'laws-fines',
    lawCitation: 'IRR of RA 10930, Rule IV',
    ruleOfThumb: {
      en: "10 or more demerit points = Mandatory Driver's Re-orientation Course + exam before renewal.",
      tl: "10 o higit pang demerit points = Sapilitang Driver's Re-orientation Course at exam bago mag-renew.",
    },
    prompt: {
      en: 'What happens if a driver accumulates 10 or more demerit points?',
      tl: 'Ano ang mangyayari kung ang isang drayber ay makaipon ng 10 o higit pang demerit points?',
    },
    options: [
      { id: 'A', en: 'Automatic permanent revocation', tl: 'Awtomatikong permanenteng pagbawi ng lisensya' },
      {
        id: 'B',
        en: "Mandatory completion of a Driver's Re-orientation Course before license renewal",
        tl: "Sapilitang pagkuha ng Driver's Re-orientation Course bago makapag-renew",
      },
      { id: 'C', en: 'Exemption from future renewal fees', tl: 'Libre sa susunod na renewal fee' },
      { id: 'D', en: 'Downgrade from Pro to Non-Pro', tl: 'Pagbaba mula Pro patungong Non-Pro' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: "Accumulating 10 or more demerit points requires the driver to complete a mandatory LTO Driver's Re-orientation Course and pass an exam prior to renewal.",
      tl: "Ang pagkakaroon ng 10 o higit pang demerit points ay nangangailangan ng Driver's Re-orientation Course at exam bago makapag-renew.",
    },
  },
  {
    id: 'pdf-cde-05',
    codeLabel: 'CDE-05',
    isOfficialPdfCore: true,
    categories: ['cde'],
    domain: 'laws-fines',
    lawCitation: "LTO Citizen's Charter (Delinquent License Renewal)",
    ruleOfThumb: {
      en: 'Expired > 2 years (delinquent/dormant) = Retake BOTH Automated Theoretical Exam & Practical Driving Test.',
      tl: 'Paso nang higit sa 2 taon (dormant) = Muling ipasa ang parehong Theoretical at Practical exams.',
    },
    prompt: {
      en: "If a driver's license has been expired for more than 2 years, what is required in addition to renewal fees and the CDE certificate?",
      tl: 'Kung ang lisensya ay paso (expired) nang higit sa 2 taon, ano ang kailangan bukod sa renewal fee at CDE certificate?',
    },
    options: [
      { id: 'A', en: 'Affidavit of Loss only', tl: 'Affidavit of Loss lamang' },
      {
        id: 'B',
        en: 'Retaking both the Automated Theoretical Exam and Practical Driving Test',
        tl: 'Muling pagkuha ng Automated Theoretical Exam at Practical Driving Test',
      },
      { id: 'C', en: 'Barangay Clearance', tl: 'Barangay Clearance' },
      { id: 'D', en: 'A new Student Permit', tl: 'Bagong Student Permit' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'A license expired for more than 2 years becomes dormant/delinquent, requiring the holder to pass both the theoretical and practical exams again upon renewal.',
      tl: 'Ang lisensyang paso nang higit sa 2 taon ay itinuturing na dormant, kaya kailangang ipasa muli ang theoretical at practical exams sa pag-renew.',
    },
  },
];
