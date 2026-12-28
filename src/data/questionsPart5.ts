import type { Question } from '../types';

/**
 * Part 5: Official LTMS Practice Exam Items (24 items)
 * Covers traffic sign violations (rolling stop), PWD emergencies, licensing rules (age, initial class,
 * 10-year validity, expired renewal, confiscation, 15-day suspension), RA 10913 mount height,
 * RA 11229 CRS exemptions, RA 10586 field sobriety tests & ABA, auxiliary lamps, plates,
 * ambulance yielding, PMVIC/MVIS inspection, and MVUC.
 */
export const LTO_QUESTIONS_PART_5: Question[] = [
  {
    id: 'ltms-01',
    categories: ['tdc', 'non-prof', 'prof', 'cde', 'signs'],
    domain: 'laws-fines',
    lawCitation: 'JAO 2014-01 — Disregarding Traffic Signs',
    ruleOfThumb: {
      en: 'A "rolling stop" at a STOP sign still violates traffic signs — wheels must stop completely.',
      tl: 'Ang "rolling stop" sa STOP sign ay paglabag sa senyas trapiko — dapat ganap na huminto.',
    },
    prompt: {
      en: 'Which of the following acts is a direct violation of a traffic sign?',
      tl: 'Alin sa mga sumusunod ang direktang paglabag sa isang senyas trapiko (traffic sign)?',
    },
    options: [
      { id: 'A', en: 'Performing a rolling stop at a STOP sign', tl: 'Pagsasagawa ng rolling stop sa STOP sign' },
      { id: 'B', en: 'Driving under the influence of alcohol', tl: 'Pagmamaneho nang lasing sa alak o droga' },
      { id: 'C', en: 'Listening to loud music inside the car', tl: 'Pakikinig ng malakas na musika sa sasakyan' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'Failing to come to a complete halt at a STOP sign (a "rolling stop") is classified as Disregarding Traffic Sign under JAO 2014-01. Drunk driving is penalized separately under RA 10586, while loud car audio does not violate a traffic sign.',
      tl: 'Ang hindi ganap na paghinto sa STOP sign ("rolling stop") ay isang paglabag na Disregarding Traffic Sign sa ilalim ng JAO 2014-01.',
    },
  },
  {
    id: 'ltms-02',
    categories: ['tdc', 'non-prof', 'prof', 'cde'],
    domain: 'vehicle-safety',
    lawCitation: 'Filipino Driver’s Manual — Evasive Defensive Driving',
    ruleOfThumb: {
      en: 'Unexpected road hazard: Keep firm grip on the wheel and steer/shift to an open space.',
      tl: 'Biglaang panganib sa daan: Hawakan nang mahigpit ang manibela at lumipat sa ligtas na espasyo.',
    },
    prompt: {
      en: 'Driving along an open road, a PWD in a wheelchair abruptly crosses the road. How do you prevent yourself from hitting the PWD?',
      tl: 'Habang nagmamaneho sa maluwag na daan, biglang tumawid ang isang PWD na naka-wheelchair. Paano mo maiiwasang mabangga siya?',
    },
    options: [
      { id: 'A', en: 'Move fast to get ahead', tl: 'Bilisan upang makalagpas agad' },
      { id: 'B', en: 'Grip wheel and shift to an open space', tl: 'Hawakan ang manibela at umiwas sa bakante' },
      { id: 'C', en: 'Prepare to stop slowly', tl: 'Maghandang huminto nang marahan' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Defensive driving teaches maintaining full steering control: hold onto the steering wheel firmly and steer smoothly into a clear, open space to avoid striking the person in the wheelchair without losing vehicle stability.',
      tl: 'Sa defensive driving, hawakan nang mahigpit ang manibela at ilipat ang sasakyan sa ligtas at bakanteng espasyo upang maiwasan ang biglaang tumatawid na PWD.',
    },
  },
  {
    id: 'ltms-03',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'RA 10930 Sec. 3 — Driver’s License Validity',
    ruleOfThumb: {
      en: 'Clean record at renewal (0 demerit points) = 10-year maximum license validity.',
      tl: 'Walang traffic violation sa pag-renew = hanggang 10 taong bisa ng lisensya.',
    },
    prompt: {
      en: 'What is the maximum validity of a driver’s license if the holder has no traffic violation at the time of renewal?',
      tl: 'Ano ang pinakamahabang bisa ng lisensya kung walang traffic violation ang drayber sa oras ng pag-renew?',
    },
    options: [
      { id: 'A', en: '5 years validity', tl: '5 taong bisa' },
      { id: 'B', en: '10 years validity', tl: '10 taong bisa' },
      { id: 'C', en: '15 years validity', tl: '15 taong bisa' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Under Republic Act No. 10930, drivers who have zero traffic violations during their previous license term qualify for a 10-year validity period upon renewal.',
      tl: 'Sa ilalim ng RA 10930, ang mga drayber na walang traffic violation ay makakatanggap ng hanggang 10 taong bisa ng lisensya sa pag-renew.',
    },
  },
  {
    id: 'ltms-04',
    categories: ['tdc', 'non-prof', 'prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'RA 10913 — Anti-Distracted Driving Act IRR',
    ruleOfThumb: {
      en: 'Mounted GPS/phone must stay within 4 inches from the base/top of the dashboard.',
      tl: 'Ang nakakabit na cellphone o GPS ay hindi dapat lumampas ng 4 pulgada mula sa dashboard.',
    },
    prompt: {
      en: 'What is the maximum height a driver can install a mobile phone mount from the base of the dashboard?',
      tl: 'Ano ang pinakamataas na sukat na maaaring pagkabitan ng cellphone mula sa base ng dashboard?',
    },
    options: [
      { id: 'A', en: '2 inches', tl: '2 pulgada' },
      { id: 'B', en: '4 inches', tl: '4 na pulgada' },
      { id: 'C', en: '6 inches', tl: '6 na pulgada' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Under the IRR of RA 10913 (Anti-Distracted Driving Act), hands-free navigation mounts are only legal if they do not extend more than 4 inches from the top/base line of the dashboard so the driver’s line of sight stays unobstructed.',
      tl: 'Sa ilalim ng RA 10913, maaari lamang ikabit ang cellphone o GPS kung hindi ito tataas ng 4 na pulgada mula sa dashboard upang hindi makaharang sa tanaw ng drayber.',
    },
  },
  {
    id: 'ltms-05',
    categories: ['tdc', 'non-prof', 'prof'],
    domain: 'laws-fines',
    lawCitation: 'RA 10930 / LTO MC 2019-2176 — Licensing Age',
    ruleOfThumb: {
      en: 'Student Permit = 16 years old; Non-Professional DL = at least 17 years old.',
      tl: 'Student Permit = 16 anyos; Non-Professional DL = hindi bababa sa 17 taong gulang.',
    },
    prompt: {
      en: 'What is the minimum allowed age to apply for a Non-Professional Driver’s License (NPDL)?',
      tl: 'Ano ang pinakamababang edad na pinapayagang mag-apply ng Non-Professional Driver’s License?',
    },
    options: [
      { id: 'A', en: '16 years old', tl: '16 taong gulang' },
      { id: 'B', en: '17 years old', tl: '17 taong gulang' },
      { id: 'C', en: '20 years old', tl: '20 taong gulang' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Applicants must be at least 17 years old to apply for a Non-Professional Driver’s License (after holding a Student Permit for at least 31 days). Applicants aged 17 require written parental/guardian consent.',
      tl: 'Kailangang hindi bababa sa 17 taong gulang upang makapag-apply ng Non-Professional Driver’s License (pagkatapos ng hindi bababa sa 31 araw na Student Permit).',
    },
  },
  {
    id: 'ltms-06',
    categories: ['tdc', 'non-prof', 'prof'],
    domain: 'laws-fines',
    lawCitation: 'LTO MC 2019-2176 — Initial License Classification',
    ruleOfThumb: {
      en: 'New applicants ALWAYS start with Non-Professional Driver’s License (NPDL) before upgrading to PDL.',
      tl: 'Ang unang lisensya ng mga bagong aplikante ay laging Non-Professional Driver’s License (NPDL).',
    },
    prompt: {
      en: 'What is the initial Driver’s License classification issued to applicants of a new license?',
      tl: 'Ano ang unang klasipikasyon ng Driver’s License na ibinibigay sa mga bagong aplikante?',
    },
    options: [
      { id: 'A', en: 'Professional Driver’s License (PDL)', tl: 'Professional Driver’s License (PDL)' },
      { id: 'B', en: 'Non-Professional Driver’s License (NPDL)', tl: 'Non-Professional Driver’s License (NPDL)' },
      { id: 'C', en: 'Either NPDL or PDL', tl: 'Alinman sa NPDL o PDL' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'All new driver’s license applicants upgrading from a Student Permit must initially obtain a Non-Professional Driver’s License (NPDL). Upgrading to a Professional Driver’s License (PDL) requires holding an NPDL for the required holding period.',
      tl: 'Lahat ng bagong aplikante mula Student Permit ay unang binibigyan ng Non-Professional Driver’s License (NPDL) bago maaaring mag-apply ng Professional (PDL).',
    },
  },
  {
    id: 'ltms-07',
    categories: ['tdc', 'non-prof', 'prof', 'signs'],
    domain: 'vehicle-safety',
    lawCitation: 'Filipino Driver’s Manual — Curve Approach',
    ruleOfThumb: {
      en: 'Approaching a sharp curve: Always SLOW DOWN before entering the bend.',
      tl: 'Papalapit sa matalim na kurbada: Magpabagal BAGO pumasok sa liko.',
    },
    prompt: {
      en: 'What should you do when approaching a sharp curve on a road?',
      tl: 'Ano ang dapat mong gawin kapag papalapit sa isang matalim na kurbada?',
    },
    options: [
      { id: 'A', en: 'Slow down', tl: 'Magpabagal' },
      { id: 'B', en: 'Come to a full stop before the curve', tl: 'Huminto nang tuluyan bago ang kurbada' },
      { id: 'C', en: 'Drive at the highest gear', tl: 'Magmaneho sa pinakamataas na kambyo' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'Reduce speed smoothly BEFORE entering a sharp curve so your tires maintain grip through the turn. Stopping on the highway creates rear-end hazards, while high gear reduces engine control.',
      tl: 'Laging magpabagal bago pumasok sa matalim na kurbada upang manatili ang kapit ng gulong at kontrol sa sasakyan.',
    },
  },
  {
    id: 'ltms-08',
    categories: ['non-prof', 'prof', 'cde', 'add-code'],
    transition: 'A-to-B',
    domain: 'laws-fines',
    lawCitation: 'RA 11229 Sec. 5 — Child Restraint Medical Exemption',
    ruleOfThumb: {
      en: 'CRS Exemption (RA 11229): Medical emergencies needing immediate treatment, or height ≥ 150 cm.',
      tl: 'Eksepsyon sa RA 11229: Kung ang bata ay nangangailangan ng agarang lunas-medikal, o taas ≥ 150 cm.',
    },
    prompt: {
      en: 'When can a child be exempted from being seated in a Child Restraint System (CRS)?',
      tl: 'Kailan maaaring ma-exempt ang isang bata sa paggamit ng Child Restraint System (CRS)?',
    },
    options: [
      { id: 'A', en: 'If late for a routine appointment', tl: 'Kung mahuhuli na sa appointment' },
      { id: 'B', en: 'If the child is going to school', tl: 'Kung papunta sa paaralan ang bata' },
      { id: 'C', en: 'If needing immediate medical treatment', tl: 'Kung kailangan ng agarang lunas-medikal' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Under RA 11229 Section 5, a child is exempted from using a CRS during medical emergencies requiring immediate treatment, or when the child has a medical/developmental condition certified by a physician, or reaches at least 150 cm in height.',
      tl: 'Sa ilalim ng RA 11229, exempted ang bata sa CRS kung may medical emergency at kailangan ng agarang lunas, o kung 150 cm pataas na ang tangkad.',
    },
  },
  {
    id: 'ltms-09',
    categories: ['tdc', 'non-prof', 'prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'Filipino Driver’s Manual — Driver Responsibility',
    ruleOfThumb: {
      en: 'Follow traffic rules at ALL times while at the steering wheel—not only when an enforcer is watching.',
      tl: 'Sundin ang batas-trapiko sa lahat ng oras habang nasa manibela.',
    },
    prompt: {
      en: 'When do you need to follow traffic rules and regulations?',
      tl: 'Kailan mo kailangang sundin ang mga batas at regulasyon sa trapiko?',
    },
    options: [
      { id: 'A', en: 'Only when avoiding an enforcer', tl: 'Kapag umiiwas sa traffic enforcer' },
      { id: 'B', en: 'Only when the vehicle is parked', tl: 'Kapag nakaparada lamang ang sasakyan' },
      { id: 'C', en: 'At all times while at the steering wheel', tl: 'Habang nasa manibela at nagmamaneho' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Every licensed driver must observe Philippine traffic laws consistently whenever operating a vehicle ("while at the steering wheel"), regardless of whether traffic officers are present.',
      tl: 'Ang batas-trapiko ay dapat sundin sa lahat ng pagkakataon habang ikaw ay nasa manibela upang mapanatili ang kaligtasan sa daan.',
    },
  },
  {
    id: 'ltms-10',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'RA 10586 IRR — Alcohol Breath Analyzer (ABA) Trigger',
    ruleOfThumb: {
      en: 'DUI Procedure: Officer conducts 3 Field Sobriety Tests first; failing ANY ONE triggers the ABA.',
      tl: 'Kapag bumagsak sa kahit isa sa tatlong field sobriety tests, gagamitin ang Alcohol Breath Analyzer (ABA).',
    },
    prompt: {
      en: 'When shall an Alcohol Breath Analyzer (ABA) be used during a DUI apprehension?',
      tl: 'Kailan gagamitin ang Alcohol Breath Analyzer (ABA) sa pagsusuri sa drayber?',
    },
    options: [
      { id: 'A', en: 'Whenever an officer insists without tests', tl: 'Kapag ipinilit ng enforcer kahit walang test' },
      { id: 'B', en: 'When failing at least one field sobriety test', tl: 'Kapag bumagsak sa kahit isang field sobriety test' },
      { id: 'C', en: 'When passing all field sobriety tests', tl: 'Kapag pumasa sa lahat ng field sobriety tests' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Under RA 10586 IRR, an apprehended driver with probable cause first undergoes the three field sobriety tests. Failing at least one test requires undergoing the Alcohol Breath Analyzer (ABA) test.',
      tl: 'Ayon sa RA 10586 IRR, gagamitin ang ABA kapag bumagsak ang drayber sa kahit isa sa mga field sobriety test.',
    },
  },
  {
    id: 'ltms-11',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'RA 10586 IRR — Three Standardized Field Sobriety Tests',
    ruleOfThumb: {
      en: 'The 3 Field Sobriety Tests (SFST): Eye test (HGN), Walk-and-Turn, and One-Leg Stand.',
      tl: 'Ang 3 Field Sobriety Tests: Eye test, Walk-and-Turn, at One-Leg Stand.',
    },
    prompt: {
      en: 'What are the three official field sobriety tests conducted under RA 10586?',
      tl: 'Ano ang tatlong opisyal na field sobriety tests na isinasagawa sa ilalim ng RA 10586?',
    },
    options: [
      { id: 'A', en: 'Eye test, walk-and-turn, and one-leg stand', tl: 'Eye test, walk-and-turn, at one-leg stand' },
      { id: 'B', en: 'Eye test, running straight, jumping rope', tl: 'Eye test, pagtakbo nang tuwid, jumping rope' },
      { id: 'C', en: 'Reading test, singing anthem, drinking water', tl: 'Pagbasa, pagkanta ng Lupang Hinirang, pag-inom' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'The three standardized field sobriety tests under RA 10586 are: (1) Eye Test / Horizontal Gaze Nystagmus, (2) Walk-and-Turn, and (3) One-Leg Stand.',
      tl: 'Ang tatlong opisyal na field sobriety tests sa RA 10586 ay ang Eye Test (Horizontal Gaze Nystagmus), Walk-and-Turn, at One-Leg Stand.',
    },
  },
  {
    id: 'ltms-12',
    categories: ['tdc', 'non-prof', 'prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'RA 4136 Sec. 29 / JAO 2014-01 — Driving with Expired License',
    ruleOfThumb: {
      en: 'Expired license = Strictly NOT allowed to drive anywhere, not even straight to LTO.',
      tl: 'Paso ang lisensya = Mahigpit na BAWAL magmaneho kahit papunta mismo sa tanggapan ng LTO.',
    },
    prompt: {
      en: 'Your driver’s license has just expired. Are you still allowed to drive to the nearest LTO office to renew it?',
      tl: 'Kakapaso lamang ng iyong lisensya. Pinapayagan ka pa bang magmaneho papunta sa pinakamalapit na LTO upang mag-renew?',
    },
    options: [
      { id: 'A', en: 'Yes, if abiding by traffic rules', tl: 'Oo, basta sumusunod sa batas-trapiko' },
      { id: 'B', en: 'No', tl: 'Hindi' },
      { id: 'C', en: 'Yes, if driving straight with no stops', tl: 'Oo, basta diretsong pupunta sa LTO' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'No. Driving with an expired license is equivalent to driving without a valid license (a ₱3,000 fine under JAO 2014-01). There is no grace period allowing you to drive yourself to LTO for renewal.',
      tl: 'Hindi. Ang pagmamaneho gamit ang pasong lisensya ay labag sa batas at may multa sa ilalim ng JAO 2014-01 kahit pa papunta ka sa LTO upang mag-renew.',
    },
  },
  {
    id: 'ltms-13',
    categories: ['non-prof', 'prof', 'cde', 'add-code'],
    transition: 'A-to-B',
    domain: 'laws-fines',
    lawCitation: 'RA 11229 — Child Restraint Height Threshold',
    ruleOfThumb: {
      en: 'RA 11229 Height Exemption: 150 cm (4\'11") and above AND adult seat belt fits properly.',
      tl: 'Taas para ma-exempt sa child car seat (RA 11229): 150 cm pataas.',
    },
    prompt: {
      en: 'What is the minimum height requirement for a child (12 years old and below) to be exempted from using a Child Restraint System?',
      tl: 'Ano ang kinakailangang taas ng bata (12 anyos pababa) upang ma-exempt sa paggamit ng Child Restraint System?',
    },
    options: [
      { id: 'A', en: '100 cm and above', tl: '100 cm pataas' },
      { id: 'B', en: '150 cm and above', tl: '150 cm pataas' },
      { id: 'C', en: '180 cm and above', tl: '180 cm pataas' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Under RA 11229, children 12 years and under are only exempted from a Child Restraint System if they are at least 150 centimeters (4 feet 11 inches) tall and properly restrained by the standard seat belt.',
      tl: 'Sa ilalim ng RA 11229, mae-exempt lamang sa Child Restraint System ang batang 12 pababa kung ang kanyang taas ay 150 cm (4\'11") pataas at akma ang karaniwang seat belt.',
    },
  },
  {
    id: 'ltms-14',
    categories: ['tdc', 'non-prof', 'prof', 'cde', 'add-code'],
    transition: 'A-to-B',
    domain: 'laws-fines',
    lawCitation: 'RA 4136 Sec. 18 — Display of License Plates',
    ruleOfThumb: {
      en: '4-Wheel Motor Vehicles: Display 1 plate in FRONT and 1 plate in the REAR at all times.',
      tl: 'Sa 4-wheel na sasakyan: Isang plaka sa HARAP at isang plaka sa LIKOD.',
    },
    prompt: {
      en: 'Where must you display the official license plates on a four-wheel motor vehicle?',
      tl: 'Saan dapat ikabit at ipakita ang mga opisyal na plaka (plate number) ng 4-wheel na sasakyan?',
    },
    options: [
      { id: 'A', en: 'One in front and one in the rear', tl: 'Isa sa harap at isa sa likod ng sasakyan' },
      { id: 'B', en: 'Two mounted in front', tl: 'Dalawang plaka sa harap' },
      { id: 'C', en: 'Inside front and rear windshields', tl: 'Sa loob ng harap at likod na salamin' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'Under RA 4136 Section 18, motor vehicles issued two plates must display one firmly attached in a conspicuous place on the front and one on the rear, kept clean and readable at all times.',
      tl: 'Ayon sa RA 4136 Section 18, ang mga plaka ay dapat nakakabit nang maayos at kitang-kita—isa sa harap at isa sa likuran ng sasakyan.',
    },
  },
  {
    id: 'ltms-15',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'JAO 2014-01 — 15-Day Apprehension Settlement Rule',
    ruleOfThumb: {
      en: 'Failure to settle an LTO traffic violation penalty within 15 days = 30-day license suspension!',
      tl: 'Hindi pagbayad ng multa sa loob ng 15 araw mula pagkahuli = 30-araw na suspensyon ng lisensya!',
    },
    prompt: {
      en: 'When shall a 30-day suspension of the driver’s license be imposed following an LTO traffic apprehension?',
      tl: 'Kailan ipapataw ang 30-araw na suspensyon ng driver’s license pagkatapos ng pagkahuli sa trapiko?',
    },
    options: [
      { id: 'A', en: 'Whenever any traffic violation is grave', tl: 'Kapag mabigat ang paglabag sa trapiko' },
      { id: 'B', en: 'Failure to pay fine within 15 days', tl: 'Hindi pagbayad ng multa sa loob ng 15 araw' },
      { id: 'C', en: 'Failure to pay fine within 72 hours', tl: 'Hindi pagbayad ng multa sa loob ng 72 oras' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Under JAO 2014-01 and LTO rules, an apprehended driver has 15 days from the date of apprehension to settle the fine or contest the citation. Failure to settle within 15 days results in an automatic 30-day suspension.',
      tl: 'Sa ilalim ng JAO 2014-01, ang hindi pagbabayad ng multa sa loob ng 15 araw mula nang mahuli ay nagreresulta sa 30-araw na suspensyon ng lisensya.',
    },
  },
  {
    id: 'ltms-16',
    categories: ['tdc', 'non-prof', 'prof', 'add-code'],
    transition: 'B-to-A',
    domain: 'laws-fines',
    lawCitation: 'RA 10054 Sec. 3 — DTI Helmet Standards',
    ruleOfThumb: {
      en: 'Standard motorcycle helmets must meet DTI specifications (PS mark or ICC sticker).',
      tl: 'Ang gamit na helmet ng motorsiklo ay dapat pumasa sa pamantayan ng DTI (may PS o ICC mark).',
    },
    prompt: {
      en: 'Under RA 10054, what standard specifications must a motorcycle rider’s protective helmet comply with?',
      tl: 'Sa ilalim ng RA 10054, sa aling ahensya dapat pumasa ang pamantayan ng helmet na gamit ng nagmomotorsiklo?',
    },
    options: [
      { id: 'A', en: 'Compliant with specifications of LTO', tl: 'Sumusunod sa pamantayan ng LTO' },
      { id: 'B', en: 'Compliant with specifications of DENR', tl: 'Sumusunod sa pamantayan ng DENR' },
      { id: 'C', en: 'Compliant with specifications of DTI', tl: 'Sumusunod sa pamantayan ng DTI' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'RA 10054 mandates that all motorcycle riders and passengers wear standard protective helmets complying with specifications set by the Department of Trade and Industry (DTI), verified by a PS mark or ICC sticker.',
      tl: 'Iniuutos ng RA 10054 na ang helmet ay dapat pumasa sa opisyal na pamantayan ng Department of Trade and Industry (DTI) at may tatak na PS o ICC.',
    },
  },
  {
    id: 'ltms-17',
    categories: ['non-prof', 'prof', 'add-code'],
    transition: 'A-to-B',
    domain: 'vehicle-safety',
    lawCitation: 'RA 4136 Sec. 34 / LTO AO on Auxiliary Lamps',
    ruleOfThumb: {
      en: 'Front headlights & auxiliary lamps: ONLY white or yellowish-white (selective yellow); NEVER red.',
      tl: 'Kulay ng auxiliary lamps sa harap: Puti o manilaw-nilaw na puti lamang (white or yellowish-white).',
    },
    prompt: {
      en: 'What shall be the color of headlights and auxiliary lamps installed at the front of a motor vehicle?',
      tl: 'Ano ang dapat na kulay ng mga auxiliary lamp o headlight na nakakabit sa harap ng sasakyan?',
    },
    options: [
      { id: 'A', en: 'Any color the driver prefers', tl: 'Kahit anong kulay na gusto ng drayber' },
      { id: 'B', en: 'Red', tl: 'Pula' },
      { id: 'C', en: 'White or yellowish-white', tl: 'Puti o manilaw-nilaw na puti' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Under RA 4136 Section 34 and LTO auxiliary lighting rules, forward-facing headlights and auxiliary lamps must emit white or yellowish-white light only. Red lights are strictly reserved for the rear of the vehicle.',
      tl: 'Ayon sa RA 4136 Section 34, puti o manilaw-nilaw na puti lamang ang pinapayagang kulay ng ilaw sa harap; ang pulang ilaw ay para lamang sa likuran.',
    },
  },
  {
    id: 'ltms-18',
    categories: ['tdc', 'non-prof', 'prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'RA 4136 / JAO 2014-01 — Bus & Jeepney Stops',
    ruleOfThumb: {
      en: 'Never park at designated bus or jeepney loading/unloading zones.',
      tl: 'Mahigpit na BAWAL pumarada sa hintuan ng bus o jeepney.',
    },
    prompt: {
      en: 'Are private motor vehicles allowed to park at a designated bus or jeepney stop?',
      tl: 'Pinapayagan bang pumarada ang mga pribadong sasakyan sa itinakdang hintuan ng bus o jeepney?',
    },
    options: [
      { id: 'A', en: 'Yes, if permitted by store owners', tl: 'Oo, kung pumayag ang may-ari ng tindahan' },
      { id: 'B', en: 'Yes, during off-peak hours', tl: 'Oo, kapag wala nang rush hour' },
      { id: 'C', en: 'No', tl: 'Hindi' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Parking at a designated bus or jeepney stop is strictly prohibited at all times because it obstructs public utility vehicles from loading/unloading safely at the curb and forces passengers into live traffic lanes.',
      tl: 'Hindi kailanman pinapayagan ang pagparada sa hintuan ng bus o jeepney dahil nakakaharang ito sa ligtas na pagsakay at pagbaba ng mga pasahero.',
    },
  },
  {
    id: 'ltms-19',
    categories: ['non-prof', 'prof', 'cde', 'add-code'],
    transition: 'B-to-C',
    domain: 'laws-fines',
    lawCitation: 'RA 4136 Sec. 16 — Suspension of Vehicle Registration',
    ruleOfThumb: {
      en: 'RA 4136 Sec. 16: Registration may be suspended if a vehicle is unsafe, overloaded, or causes excessive road damage.',
      tl: 'RA 4136 Sec. 16: Maaaring suspindihin ang rehistro kung ang sasakyan ay makakasira nang labis sa kalsada.',
    },
    prompt: {
      en: 'Under RA 4136 Section 16, when may the registration of a motor vehicle be suspended or refused?',
      tl: 'Sa ilalim ng RA 4136 Section 16, kailan maaaring suspindihin o tanggihan ang rehistro ng isang sasakyan?',
    },
    options: [
      { id: 'A', en: 'If the vehicle is too light for highways', tl: 'Kung masyadong magaan ang sasakyan' },
      { id: 'B', en: 'If it is not a front-wheel drive', tl: 'Kung hindi front-wheel drive ang sasakyan' },
      { id: 'C', en: 'If it causes excessive road damage', tl: 'Kung makapagdudulot ng labis na sira sa daan' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'RA 4136 Section 16 empowers LTO to suspend or refuse vehicle registration if the motor vehicle is unsightly, unsafe, overloaded, improperly marked/equipped, or capable of causing excessive damage to public highways.',
      tl: 'Sa ilalim ng RA 4136 Section 16, maaaring suspindihin ng LTO ang rehistro ng sasakyang hindi ligtas, overloaded, o may kakayahang magdulot ng labis na pinsala sa pampublikong kalsada.',
    },
  },
  {
    id: 'ltms-20',
    categories: ['tdc', 'non-prof', 'prof', 'cde'],
    domain: 'vehicle-safety',
    lawCitation: 'LTO PMVIC / MVIS Roadworthiness Mandate',
    ruleOfThumb: {
      en: 'Regular vehicle maintenance inspection (PMVIC/MVIS) verifies roadworthiness and safety.',
      tl: 'Layunin ng regular na inspeksyon ng sasakyan na tiyakin ang roadworthiness o kaligtasan nito sa daan.',
    },
    prompt: {
      en: 'What is the main purpose of having a motor vehicle undergo regular vehicle maintenance inspection?',
      tl: 'Ano ang pangunahing layunin ng pagsailalim ng sasakyan sa regular na maintenance inspection?',
    },
    options: [
      { id: 'A', en: 'Verify chassis and engine numbers only', tl: 'Suriin lamang ang chassis at engine number' },
      { id: 'B', en: 'Check the roadworthiness of the vehicle', tl: 'Suriin ang roadworthiness ng sasakyan' },
      { id: 'C', en: 'Evaluate the driver’s driving skill', tl: 'Suriin ang galing ng drayber sa pagmamaneho' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Mandatory periodic inspection checks brakes, lights, tires, steering, suspension, and emissions to verify that the vehicle is safe and roadworthy before operating on public highways.',
      tl: 'Sinusuri sa regular na inspeksyon ang preno, ilaw, gulong, manibela, at usok upang matiyak na ligtas at roadworthy ang sasakyan.',
    },
  },
  {
    id: 'ltms-21',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'right-of-way',
    lawCitation: 'RA 4136 Sec. 49 — Yielding in Congested Lanes',
    ruleOfThumb: {
      en: 'Can’t pull right or left for an approaching ambulance? Stay in your lane and stop safely so it can pass around.',
      tl: 'Kung hindi makagilid para sa ambulansya: Manatili sa linya at huminto hangga’t maaari.',
    },
    prompt: {
      en: 'If a driver has difficulty moving right or left to give way to a fast-approaching ambulance from behind, what should the driver do?',
      tl: 'Kung nahihirapang gumilid sa kanan o kaliwa upang magbigay-daan sa mabilis na papalapit na ambulansya, ano ang dapat gawin?',
    },
    options: [
      { id: 'A', en: 'Sound horn and wave others ahead', tl: 'Bumusina at pakawayin ang ibang motorista' },
      { id: 'B', en: 'Continue driving at current speed', tl: 'Ipagpatuloy ang kasalukuyang bilis' },
      { id: 'C', en: 'Stay in the lane and stop if possible', tl: 'Manatili sa linya at huminto hangga’t maaari' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'When gridlock or narrow lanes prevent pulling over, stay predictable in your lane and stop as much as possible so the ambulance driver can predictably navigate through the clearest opening.',
      tl: 'Kapag masikip ang daan at hindi makagilid, manatili sa iyong linya at huminto hangga’t maaari upang ligtas na makaiwas at makadaan ang ambulansya.',
    },
  },
  {
    id: 'ltms-22',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'RA 10930 Sec. 3 — Clean Record Requirement',
    ruleOfThumb: {
      en: 'Any traffic violation (even if settled) disqualifies you from 10-year renewal — you get 5 years instead.',
      tl: 'Hindi mabibigyan ng 10-taong lisensya kung may traffic violation kahit nabayaran na ang multa (5 taon lang).',
    },
    prompt: {
      en: 'Can a driver still be granted a 10-year validity license upon renewal if he or she has committed traffic violation(s)?',
      tl: 'Maaari pa bang mabigyan ng 10-taong bisa ng lisensya sa pag-renew ang drayber na may naitalang traffic violation?',
    },
    options: [
      { id: 'A', en: 'No', tl: 'Hindi' },
      { id: 'B', en: 'Yes, automatically upon renewal', tl: 'Oo, awtomatiko sa pag-renew' },
      { id: 'C', en: 'Yes, if paid 15 days before renewal', tl: 'Oo, kung nabayaran 15 araw bago mag-renew' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'No. Under RA 10930, even one recorded traffic violation (1 or more demerit points) during the preceding validity period limits the renewal to 5 years, even after fines are settled.',
      tl: 'Hindi. Sa ilalim ng RA 10930, sinumang may naitalang traffic violation (kahit nabayaran na ang multa) ay hanggang 5 taon lamang ang makukuhang bisa ng lisensya.',
    },
  },
  {
    id: 'ltms-23',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'RA 4136 Sec. 29 — Authority to Confiscate Licenses',
    ruleOfThumb: {
      en: 'Only LTO Law Enforcement Officers or LTO Deputized Agents have statutory authority to confiscate driver’s licenses.',
      tl: 'Tanging mga LTO Law Enforcement Officers o LTO Deputized Agents ang may awtoridad na kumumpiska ng lisensya.',
    },
    prompt: {
      en: 'Who has the legal authority to confiscate a driver’s license during a traffic violation apprehension?',
      tl: 'Sino ang may legal na awtoridad na kumumpiska ng driver’s license sa panahon ng pagkahuli sa trapiko?',
    },
    options: [
      { id: 'A', en: 'LTO Law Enforcement or Deputized Agents', tl: 'LTO Law Enforcement o LTO Deputized Agents' },
      { id: 'B', en: 'Anybody citing RA 4136 violations', tl: 'Kahit sino basta may paglabag sa RA 4136' },
      { id: 'C', en: 'Any permanent government employee', tl: 'Sinumang permanenteng kawani ng gobyerno' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'Under RA 4136 Section 29, only LTO Law Enforcement Officers and duly deputized LTO Agents possess authority to confiscate driver’s licenses (note: under recent DOTr/LTO guidelines, routine physical confiscation is replaced by LTMS alerts, while LGU enforcers only issue local citation tickets).',
      tl: 'Sa ilalim ng RA 4136 Section 29, tanging mga LTO Law Enforcement Officers at deputized LTO Agents lamang ang may awtoridad kaugnay ng kumpiskasyon ng lisensya.',
    },
  },
  {
    id: 'ltms-24',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'RA 8794 — Motor Vehicle User’s Charge (MVUC) Law',
    ruleOfThumb: {
      en: 'RA 8794 (MVUC / Road User’s Tax) applies to ALL motor vehicles registered with the LTO.',
      tl: 'Sakop ng RA 8794 (Motor Vehicle User’s Charge Law) ang LAHAT ng sasakyang nakarehistro sa LTO.',
    },
    prompt: {
      en: 'What type of motor vehicles are covered by the Motor Vehicle User’s Charge (MVUC) Law (RA 8794)?',
      tl: 'Anong uri ng mga sasakyan ang sakop ng Motor Vehicle User’s Charge (MVUC) Law (RA 8794)?',
    },
    options: [
      { id: 'A', en: 'Vehicles registered with DPWH and LTO', tl: 'Mga nakarehistro sa DPWH at LTO' },
      { id: 'B', en: 'All motor vehicles registered with LTO', tl: 'Lahat ng sasakyang nakarehistro sa LTO' },
      { id: 'C', en: 'Vehicles operating on private roads', tl: 'Mga sasakyang nasa pribadong daan lamang' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Republic Act No. 8794 imposes the annual Motor Vehicle User’s Charge (MVUC) on all motor vehicles registered with the Land Transportation Office (LTO) to fund road maintenance and road safety programs.',
      tl: 'Saklaw ng Republic Act No. 8794 ang lahat ng sasakyang nakarehistro sa LTO bilang kontribusyon para sa pagpapanatili at kaligtasan ng mga pampublikong kalsada.',
    },
  },
];
