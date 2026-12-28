import type { Question } from '../types';

/**
 * Part 2: Add DL Code Transitions (A->B, B->A, B->C/D), CDE Renewal, and Extended LTMS Core (30 items)
 */
export const LTO_QUESTIONS_PART_2: Question[] = [
  // =========================================================================
  // 4. ADD DL CODE — A-TO-B (2-WHEELS TO 4-WHEELS) (6 items)
  // =========================================================================
  {
    id: 'ab-01',
    categories: ['add-code', 'non-prof', 'prof'],
    transition: 'A-to-B',
    domain: 'vehicle-safety',
    lawCitation: 'Filipino Driver’s Manual — 4-Wheel Blind Spots & Lane Change',
    ruleOfThumb: {
      en: 'Mirrors don’t show everything — ALWAYS do a quick shoulder check before changing lanes.',
      tl: 'Hindi lahat nakikita sa salamin — LAGING gumawa ng mabilis na shoulder check bago lumipat ng linya.',
    },
    prompt: {
      en: 'When transitioning from a motorcycle (Code A) to a 4-wheel sedan or SUV (Code B), why are roof pillars and rear-quarter blind spots critical before changing lanes?',
      tl: 'Sa paglipat mula motorsiklo (Code A) patungong 4-wheel na kotse o SUV (Code B), bakit napakahalaga ng blind spots sa mga poste ng kotse at gilid-likuran bago lumipat ng linya?',
    },
    options: [
      { id: 'A', en: 'Side mirrors eliminate all blind spots', tl: 'Tinatanggal ng salamin ang blind spots' },
      { id: 'B', en: 'Pillars hide vehicles; do a shoulder check', tl: 'May blind spots; mag-shoulder check' },
      { id: 'C', en: 'Honking twice clears your blind spot', tl: 'Nililinis ng busina ang blind spot' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Unlike motorcycles with wide peripheral visibility, 4-wheel vehicles have A-, B-, and C-pillars that create blind spots large enough to conceal a motorcycle or compact car. Use SMOG: Signal, Mirrors, Over-the-shoulder check, Go.',
      tl: 'Hindi tulad ng motorsiklo, ang mga 4-wheel na sasakyan ay may mga haligi (pillars) na lumilikha ng malalaking blind spot na kayang tumakip sa buong motorsiklo. Laging gawin ang Signal, Mirrors, at Shoulder Check.',
    },
  },
  {
    id: 'ab-02',
    categories: ['add-code', 'non-prof', 'prof'],
    transition: 'A-to-B',
    domain: 'vehicle-safety',
    lawCitation: 'Filipino Driver’s Manual — Parking on Inclines',
    ruleOfThumb: {
      en: 'Uphill WITH curb: Turn wheels AWAY from curb (Left). Downhill: Turn TOWARD curb (Right).',
      tl: 'Paakyat na MAY bangketa: Ikabig PALAYO sa bangketa (Kaliwa). Pababa: Ikabig PAPUNTA sa bangketa (Kanan).',
    },
    prompt: {
      en: 'When parking a 4-wheel passenger car facing UPHILL on a street WITH a raised curb on your right, which way should you turn the front wheels?',
      tl: 'Kapag pumaparada ng 4-wheel na kotse nang PAAKYAT sa kalyeng MAY bangketa (curb) sa iyong kanan, saang direksyon dapat ikabig ang unahang gulong?',
    },
    options: [
      { id: 'A', en: 'Sharply LEFT (away from curb)', tl: 'PAKALIWA (palayo sa bangketa)' },
      { id: 'B', en: 'Sharply RIGHT (toward curb)', tl: 'PAKANAN (papunta sa bangketa)' },
      { id: 'C', en: 'Keep front wheels straight', tl: 'Panatilihing tuwid ang gulong' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'Remember "Up, Up, and Away!" Uphill with a curb = turn front wheels away from the curb (left). Downhill, or uphill with NO curb = turn front wheels toward the right edge so the vehicle rolls off the road rather than into traffic.',
      tl: 'Tandaan ang "Up, Up, and Away": Kapag paakyat at may bangketa sa kanan, ikabig pakaliwa (palayo sa bangketa) upang sumabit ang gulong kung sakaling umatras. Kapag pababa o walang bangketa, ikabig pakanan.',
    },
  },
  {
    id: 'ab-03',
    categories: ['add-code', 'non-prof', 'prof'],
    transition: 'A-to-B',
    domain: 'vehicle-safety',
    lawCitation: 'Filipino Driver’s Manual — Turning Radius & Backing Safety',
    ruleOfThumb: {
      en: 'When backing & turning a 4-wheel car, watch the front fender swing and look directly out the rear window.',
      tl: 'Kapag umaatras habang lumiliko, bantayan ang pag-ikot ng unahang fender at tumingin nang direkta sa likod.',
    },
    prompt: {
      en: 'When parallel parking or backing a 4-wheel vehicle (Code B) out of a driveway, what is the safest technique regarding turning radius and visibility?',
      tl: 'Kapag nagpa-parallel parking o umaatras ng 4-wheel na sasakyan (Code B) mula sa garahe, ano ang pinakaligtas na pamamaraan?',
    },
    options: [
      { id: 'A', en: 'Watch only the backup camera', tl: 'Tumingin lamang sa backup camera' },
      { id: 'B', en: 'Check mirrors, look back, watch front swing', tl: 'Tumingin sa likod, salamin, at unahang fender' },
      { id: 'C', en: 'Reverse out before checking traffic', tl: 'Umatras muna bago tumingin sa trapiko' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Reversing while turning swings the front fender wide in the opposite direction. Always check behind for children/obstacles, back up at walking speed, and check both mirrors and rear glass.',
      tl: 'Kapag umaatras habang lumiliko, malawak ang ikot ng unahang bahagi ng kotse. Laging suriin ang paligid para sa mga bata o sagabal at umatras nang dahan-dahan.',
    },
  },
  {
    id: 'ab-04',
    categories: ['add-code', 'non-prof', 'cde', 'prof'],
    transition: 'A-to-B',
    domain: 'laws-fines',
    lawCitation: 'RA 11229 — Child Safety in Motor Vehicles Act',
    ruleOfThumb: {
      en: 'Children 12 & below (or <150 cm / 4\'11"): Rear seat + appropriate Child Restraint System (CRS).',
      tl: 'Batang 12 pababa (o <150 cm / 4\'11"): Sa likurang upuan at may tamang Child Car Seat (CRS).',
    },
    prompt: {
      en: 'Under RA 11229 (Child Safety in Motor Vehicles Act), where must children 12 years old and below (shorter than 150 cm / 4\'11") be seated inside a private 4-wheel car?',
      tl: 'Sa ilalim ng RA 11229, saan dapat paupuin ang batang 12 taong gulang pababa (mas mababa sa 150 cm / 4\'11") sa loob ng pribadong kotse?',
    },
    options: [
      { id: 'A', en: 'Front seat on an adult’s lap', tl: 'Sa harap habang kandong ng matanda' },
      { id: 'B', en: 'Rear seat in a proper Child Restraint System', tl: 'Sa likuran na may tamang child car seat' },
      { id: 'C', en: 'Front seat with airbag turned on', tl: 'Sa harap basta bukas ang airbag' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'RA 11229 prohibits children 12 and below from sitting in the front seat unless at least 150 cm (4\'11") tall and fitting the adult seat belt properly, protecting them from forceful front airbag deployment.',
      tl: 'Ipinagbabawal ng RA 11229 na umupo sa harap ang batang 12 pababa maliban kung umabot sa 150 cm (4\'11") ang taas at sakto ang seat belt, upang maprotektahan sila laban sa lakas ng front airbag.',
    },
  },
  {
    id: 'ab-05',
    categories: ['add-code', 'non-prof', 'signs', 'prof'],
    transition: 'A-to-B',
    domain: 'laws-fines',
    lawCitation: 'TRB / Expressway Lane Discipline Regulations',
    ruleOfThumb: {
      en: 'Leftmost expressway lane = Overtaking lane ONLY. Return to middle/right lane after passing.',
      tl: 'Pinakakaliwang linya sa expressway = Overtaking lane LAMANG. Bumalik sa gitna/kanan pagkatapos mag-overtake.',
    },
    visualId: 'expressway-start',
    visualCaption: {
      en: 'Expressway Entrance Informative Sign (G1-1)',
      tl: 'Impormatibong Senyas: Pasukan ng Expressway (G1-1)',
    },
    prompt: {
      en: 'When driving a 4-wheel passenger car (Code B) on a Philippine expressway (NLEX, SLEX, TPLEX), what is the proper rule for the innermost (leftmost) lane?',
      tl: 'Kapag nagmamaneho ng 4-wheel na kotse (Code B) sa expressway ng Pilipinas, ano ang tamang patakaran sa pinakakaliwang linya?',
    },
    options: [
      { id: 'A', en: 'Cruising slowly at 60 km/h', tl: 'Pagtakbo nang mabagal sa 60 km/h' },
      { id: 'B', en: 'Overtaking only, then return right', tl: 'Overtaking lang, saka bumalik sa kanan' },
      { id: 'C', en: 'Stopping briefly to check GPS', tl: 'Paghinto saglit upang tingnan ang GPS' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Expressway lane discipline reserves the leftmost lane strictly for overtaking (max 100 km/h for Class 1 cars unless posted lower). Slow cruising in the passing lane causes dangerous right-side overtaking.',
      tl: 'Ang pinakakaliwang linya sa expressway ay nakalaan lamang sa pag-overtake (hanggang 100 km/h para sa Class 1). Ang pananatili rito nang mabagal ay nagdudulot ng panganib.',
    },
  },
  {
    id: 'ab-06',
    categories: ['add-code', 'non-prof', 'signs', 'prof'],
    transition: 'A-to-B',
    domain: 'signs',
    dpwhCode: 'R5-1',
    lawCitation: 'RA 4136 Sec. 46 / JAO 2014-01',
    ruleOfThumb: {
      en: 'No Parking (R5-1): Brief stop to drop off/pick up at the wheel is allowed; NEVER leave the car unattended.',
      tl: 'No Parking (R5-1): Maaaring huminto nang saglit upang magbaba/magsakay, ngunit BAWAL iwanan ang sasakyan.',
    },
    visualId: 'no-parking',
    visualCaption: {
      en: 'Regulatory Sign: No Parking (R5-1)',
      tl: 'Babalang Senyas: Bawal Pumarada (R5-1)',
    },
    prompt: {
      en: 'What is the legal rule when you see this "No Parking" sign (R5-1) along a commercial street?',
      tl: 'Ano ang legal na patakaran kapag nakita mo ang senyas na "No Parking" (R5-1) sa isang komersyal na kalye?',
    },
    options: [
      { id: 'A', en: 'Park 15 mins with hazard lights on', tl: 'Pumarada ng 15 minuto nang may hazard' },
      { id: 'B', en: 'Brief drop-off only; do not leave car', tl: 'Mabilisang baba/sakay lang; bawal iwanan' },
      { id: 'C', en: 'Parking is allowed on weekends', tl: 'Pwede pumarada tuwing weekend' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Hazard lights never grant permission to park illegally. "No Parking" forbids parking or leaving the vehicle unattended, whereas "No Stopping" forbids even brief passenger drop-offs.',
      tl: 'Hindi ginagawang legal ng hazard lights ang maling pagparada. Ipinagbabawal ng "No Parking" ang pagparada o pag-iwan sa sasakyan.',
    },
  },

  // =========================================================================
  // 5. ADD DL CODE — B-TO-A (4-WHEELS TO 2-WHEELS) (6 items)
  // =========================================================================
  {
    id: 'ba-01',
    categories: ['add-code', 'non-prof', 'signs', 'prof'],
    transition: 'B-to-A',
    domain: 'laws-fines',
    lawCitation: 'DPWH DO 123 (2001) / LTO AO 2006-01 — 400cc Expressway Rule',
    ruleOfThumb: {
      en: 'Expressway Rule: Only motorcycles with 400cc engine displacement and ABOVE may enter.',
      tl: 'Patakaran sa Expressway: Mga motorsiklong 400cc PATAAS lamang ang pinapayagang pumasok.',
    },
    visualId: 'no-motorcycles',
    visualCaption: {
      en: 'Regulatory Sign: Sub-400cc Motorcycles Prohibited (R2-5)',
      tl: 'Pagbabawal na Senyas: Bawal ang Motorsiklong Mababa sa 400cc (R2-5)',
    },
    prompt: {
      en: 'Under Philippine expressway regulations (DPWH DO 123 & LTO guidelines), what is the minimum engine displacement required for a motorcycle (DL Code A) to legally enter expressways like NLEX, SLEX, or CALAX?',
      tl: 'Sa ilalim ng mga patakaran sa expressway ng Pilipinas, ano ang pinakamababang engine displacement upang legal na makapasok ang motorsiklo (DL Code A) sa NLEX, SLEX, o CALAX?',
    },
    options: [
      { id: 'A', en: '150cc and above', tl: '150cc pataas' },
      { id: 'B', en: '200cc and above', tl: '200cc pataas' },
      { id: 'C', en: '400cc and above', tl: '400cc pataas' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Under Toll Regulatory Board (TRB) and DPWH rules, only motorcycles with an engine displacement of 400cc and above (as listed on the LTO OR/CR) are permitted on controlled-access expressways.',
      tl: 'Ayon sa TRB at DPWH, mga motorsiklong 400cc pataas lamang (base sa OR/CR) ang pinapayagan sa mga expressway upang matiyak ang katatagan sa mabilis na takbo.',
    },
  },
  {
    id: 'ba-02',
    categories: ['add-code', 'non-prof', 'tdc', 'cde', 'prof'],
    transition: 'B-to-A',
    domain: 'laws-fines',
    lawCitation: 'RA 10054 — Motorcycle Helmet Act of 2009',
    ruleOfThumb: {
      en: 'RA 10054: BOTH rider and back-rider must wear standard helmets with ICC or PS stickers.',
      tl: 'RA 10054: PAREHONG drayber at angkas ay dapat nakasuot ng helmet na may ICC o PS sticker.',
    },
    prompt: {
      en: 'Under Republic Act No. 10054 (Motorcycle Helmet Act of 2009), which helmets are legally compliant for both rider and back-rider on public roads?',
      tl: 'Sa ilalim ng RA 10054 (Motorcycle Helmet Act of 2009), aling mga helmet ang legal na pinapayagan para sa drayber at angkas sa pampublikong kalsada?',
    },
    options: [
      { id: 'A', en: 'Hard hats or bicycle helmets', tl: 'Hard hat o helmet ng bisikleta' },
      { id: 'B', en: 'DTI PS or ICC-marked motorcycle helmets', tl: 'Motorcycle helmet na may PS o ICC sticker' },
      { id: 'C', en: 'Rider only; back-rider is exempt', tl: 'Drayber lang; libre ang angkas' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'RA 10054 mandates that both motorcycle rider and passenger wear DTI-certified protective helmets (PS or ICC sticker) on all roads regardless of trip length, with fines from ₱1,500 up to ₱10,000 + confiscation on the 4th offense.',
      tl: 'Iniuutos ng RA 10054 na parehong drayber at angkas ay magsuot ng helmet na may PS o ICC sticker sa lahat ng oras sa anumang kalsada, na may multang ₱1,500 hanggang ₱10,000.',
    },
  },
  {
    id: 'ba-03',
    categories: ['add-code', 'non-prof', 'cde', 'prof'],
    transition: 'B-to-A',
    domain: 'laws-fines',
    lawCitation: 'RA 10666 — Children’s Safety on Motorcycles Act of 2015',
    ruleOfThumb: {
      en: 'RA 10666 3-Point Rule: Feet reach foot pegs + Arms grasp rider’s waist + Standard helmet.',
      tl: 'RA 10666: Abot ng paa ang foot peg + Abot ng braso ang baywang ng drayber + May suot na tamang helmet.',
    },
    prompt: {
      en: 'Under RA 10666 (Children’s Safety on Motorcycles Act), when is a child legally allowed to ride as a passenger on a motorcycle on a public road?',
      tl: 'Sa ilalim ng RA 10666, kailan lamang legal na pinapayagang umangkas ang isang bata sa motorsiklo sa pampublikong kalsada?',
    },
    options: [
      { id: 'A', en: 'Seated in front holding handlebars', tl: 'Nakaupo sa harap hawak ang manibela' },
      { id: 'B', en: 'Feet on pegs, grips waist, wears helmet', tl: 'Abot ang foot pegs, baywang, at naka-helmet' },
      { id: 'C', en: 'Tied to rider with a blanket', tl: 'Nakatali sa drayber gamit ang kumot' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'RA 10666 strictly prohibits children on motorcycles along busy roads unless ALL three physical criteria are met: feet reach foot pegs, arms grasp the rider’s waist, and a standard helmet is worn.',
      tl: 'Mahigpit na ipinagbabawal ng RA 10666 ang pag-angkas ng bata maliban kung natutugunan ang lahat ng tatlong kondisyon: abot ang foot pegs, abot ang baywang ng drayber, at may suot na tamang helmet.',
    },
  },
  {
    id: 'ba-04',
    categories: ['add-code', 'non-prof', 'prof'],
    transition: 'B-to-A',
    domain: 'vehicle-safety',
    lawCitation: 'Filipino Driver’s Manual — Motorcycle Braking Dynamics',
    ruleOfThumb: {
      en: 'Front brake provides ~70% of motorcycle stopping power — apply BOTH brakes progressively.',
      tl: 'Ang front brake ay nagbibigay ng ~70% lakas ng pagpreno — gamitin ang PAREHONG preno nang dahan-dahan.',
    },
    prompt: {
      en: 'When coming to a quick controlled stop on a 2-wheel motorcycle (Code A), how should you distribute braking force?',
      tl: 'Kapag kailangang huminto nang mabilis ngunit kontrolado sa isang motorsiklo (Code A), paano dapat gamitin ang preno?',
    },
    options: [
      { id: 'A', en: 'Rear brake only to avoid flipping', tl: 'Rear brake lamang upang di tumaob' },
      { id: 'B', en: 'Both brakes progressively while upright', tl: 'Sabay na front at rear brake habang tuwid' },
      { id: 'C', en: 'Front brake hard while leaning', tl: 'Biglang front brake habang nakahilig' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Weight shifts forward onto the front tire during braking, giving the front brake ~70% of total stopping power. Progressive application of both brakes while upright prevents rear skids and minimizes stopping distance.',
      tl: 'Kapag pumepreno, lumilipat ang bigat sa unahang gulong kaya ~70% ng lakas ng paghinto ay galing sa front brake. Ang sabay at marahang paggamit ng parehong preno habang tuwid ang motorsiklo ang pinakaligtas.',
    },
  },
  {
    id: 'ba-05',
    categories: ['add-code', 'non-prof', 'prof'],
    transition: 'B-to-A',
    domain: 'right-of-way',
    lawCitation: 'LTO AO 2008-015 — Motorcycle Lane & Visibility Rules',
    ruleOfThumb: {
      en: 'Keep headlights on day & night, use designated motorcycle lanes, and stay out of car blind spots.',
      tl: 'Panatilihing bukas ang headlight araw at gabi, gamitin ang motorcycle lane, at umiwas sa blind spot ng mga kotse.',
    },
    prompt: {
      en: 'What is the safest lane positioning strategy for a motorcycle rider (Code A) traveling on a multi-lane city road alongside 4-wheel vehicles?',
      tl: 'Ano ang pinakaligtas na posisyon sa linya para sa isang nagmomotorsiklo (Code A) sa malapad na kalsadang kasabay ang mga 4-wheel na sasakyan?',
    },
    options: [
      { id: 'A', en: 'Weave rapidly between moving lanes', tl: 'Sumingit nang mabilis sa mga linya' },
      { id: 'B', en: 'Ride on the oily strip behind trucks', tl: 'Pumuwesto sa madulas na gitna sa likod ng trak' },
      { id: 'C', en: 'Use bike lane, stay visible, headlights on', tl: 'Gamitin ang bike lane, magpakita, bukas ang ilaw' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Under LTO AO 2008-015, motorcycles must keep headlights on even during daytime for conspicuity, observe motorcycle lanes where marked, and avoid lingering in adjacent vehicle blind spots.',
      tl: 'Ayon sa LTO AO 2008-015, dapat nakabukas ang headlight ng motorsiklo kahit araw, gumamit ng motorcycle lane kung mayroon, at huwag magbabad sa blind spot ng ibang sasakyan.',
    },
  },
  {
    id: 'ba-06',
    categories: ['add-code', 'non-prof', 'signs', 'prof'],
    transition: 'B-to-A',
    domain: 'vehicle-safety',
    lawCitation: 'Filipino Driver’s Manual — Motorcycle Curve Navigation',
    ruleOfThumb: {
      en: 'Curves: Slow down BEFORE the turn, look through the exit, roll smoothly on throttle.',
      tl: 'Sa Kurbada: Magpabagal BAGO lumiko, tumingin sa dulo ng kurbada, at dahan-dahang bumawi sa silinyador.',
    },
    visualId: 'sharp-curve-right',
    visualCaption: {
      en: 'Warning Sign: Sharp Curve Ahead (W1-1)',
      tl: 'Babalang Senyas: Matalim na Kurbada sa Unahan (W1-1)',
    },
    prompt: {
      en: 'When approaching a sharp highway curve on a motorcycle at speeds above 30 km/h, what technique ensures stable cornering?',
      tl: 'Kapag papalapit sa matalim na kurbada gamit ang motorsiklo sa bilis na higit 30 km/h, anong teknik ang nagbibigay ng matatag na pagliko?',
    },
    options: [
      { id: 'A', en: 'Enter fast and brake mid-curve', tl: 'Pumasok nang mabilis at pumreno sa gitna' },
      { id: 'B', en: 'Slow down before curve, look through exit', tl: 'Magpabagal bago lumiko, tumingin sa labasan' },
      { id: 'C', en: 'Shift to neutral with feet down', tl: 'Mag-neutral at ibaba ang mga paa' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Finish braking while upright BEFORE entering the curve. Hard braking mid-lean washes out the front tire; looking through the turn exit keeps your trajectory smooth and stable.',
      tl: 'Laging magpabagal habang nakatuwid pa BAGO pumasok sa kurbada at tumingin sa dulo ng daang patutunguhan upang hindi madulas ang unahang gulong.',
    },
  },

  // =========================================================================
  // 6. ADD DL CODE — B-TO-C/D (LIGHT TO HEAVY VEHICLES) (6 items)
  // =========================================================================
  {
    id: 'bc-01',
    categories: ['add-code', 'prof'],
    transition: 'B-to-C',
    domain: 'vehicle-safety',
    lawCitation: 'LTO Heavy Vehicle Dynamics — No-Zone Blind Spots',
    ruleOfThumb: {
      en: 'The RIGHT side of a heavy truck is its largest, most dangerous blind spot ("No-Zone").',
      tl: 'Ang KANANG bahagi ng malaking trak ang pinakamalaki at pinakamapanganib nitong blind spot ("No-Zone").',
    },
    visualId: 'truck-blind-spots',
    visualCaption: {
      en: 'Heavy Truck "No-Zone" Blind Spot Diagram',
      tl: 'Diagram ng "No-Zone" Blind Spots ng Malaking Trak',
    },
    prompt: {
      en: 'When upgrading from a light car (Code B) to a heavy truck or bus (Code C/D), which side of the vehicle has the largest and most hazardous blind spot ("No-Zone")?',
      tl: 'Kapag nag-upgrade mula maliit na kotse (Code B) patungong malaking trak o bus (Code C/D), aling bahagi ng sasakyan ang may pinakamalaki at pinakamapanganib na blind spot?',
    },
    options: [
      { id: 'A', en: 'Outside the driver’s left window', tl: 'Sa labas ng kaliwang bintana' },
      { id: 'B', en: 'Entire right side, plus front and rear', tl: 'Buong kanang gilid, harap, at likuran' },
      { id: 'C', en: 'None; truck cabs sit higher', tl: 'Wala dahil mataas ang upuan' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Sitting high on the left creates a massive right-side blind spot where sedans and motorcycles vanish completely. Convex mirrors must be properly adjusted and checked continuously before any right turn or lane change.',
      tl: 'Dahil mataas ang upuan sa kaliwa, malaking blind spot ang buong kanang gilid ng trak/bus kung saan madaling matakpan ang mga motorsiklo at kotse. Laging gumamit ng convex mirror bago kumanan.',
    },
  },
  {
    id: 'bc-02',
    categories: ['add-code', 'prof'],
    transition: 'B-to-C',
    domain: 'vehicle-safety',
    lawCitation: 'LTO Heavy Vehicle Turning Radius & Off-Tracking',
    ruleOfThumb: {
      en: 'Off-tracking: Rear wheels cut tighter inside turns — keep right side closed against squeezing bikes before turning.',
      tl: 'Off-tracking: Mas papasok ang daan ng likurang gulong — huwag mag-iwan ng maluwag na puwang sa kanan bago kumanan.',
    },
    prompt: {
      en: 'What is "off-tracking" when making a right turn in a long rigid truck or articulated vehicle (Code C/CE), and how must you manage it safely?',
      tl: 'Ano ang "off-tracking" kapag lumiliko pakanan gamit ang mahabang trak o trailer (Code C/CE), at paano ito ligtas na ginagawa?',
    },
    options: [
      { id: 'A', en: 'Rear wheels cut tighter; close right gap', tl: 'Mas papasok ang likurang gulong; isara ang kanan' },
      { id: 'B', en: 'Rear wheels drift wider to the outside', tl: 'Mas malawak sa labas ang likurang gulong' },
      { id: 'C', en: 'Swing left early leaving right gap open', tl: 'Lumipat pakaliwa at mag-iwan ng puwang sa kanan' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'In off-tracking, rear axles cut inside the front wheels’ arc and can crush curbs or vehicles squeezing on the right. Approach slowly, block right-side squeezing, and monitor right mirrors continuously.',
      tl: 'Sa off-tracking, mas pumapasok sa loob ang likurang gulong kaya maaaring masagasaan ang bangketa o sasakyang sumisingit sa kanan. Magpabagal at bantayan nang mabuti ang kanang salamin.',
    },
  },
  {
    id: 'bc-03',
    categories: ['add-code', 'prof'],
    transition: 'B-to-C',
    domain: 'vehicle-safety',
    lawCitation: 'LTO Heavy Commercial Air-Brake & Downhill Safety',
    ruleOfThumb: {
      en: 'Steep Descents: Shift to a LOWER gear BEFORE descending to use engine braking and prevent brake fade.',
      tl: 'Matarik na Lusong: Magkambyo sa MABABANG gear BAGO lumusong upang gumana ang engine brake at hindi uminit ang preno.',
    },
    prompt: {
      en: 'When driving a loaded heavy truck or bus (Code C/D) down a long, steep mountain road, how do you prevent catastrophic brake fade?',
      tl: 'Kapag nagmamaneho ng may kargang trak o bus (Code C/D) pababa sa mahaba at matarik na kalsada, paano maiiwasan ang pag-init at pagpalya ng preno (brake fade)?',
    },
    options: [
      { id: 'A', en: 'Shift to Neutral and ride foot brake', tl: 'Mag-neutral at diinan nang tuloy-tuloy ang preno' },
      { id: 'B', en: 'Downshift before slope for engine braking', tl: 'Mag-low gear bago lumusong (engine braking)' },
      { id: 'C', en: 'Turn off engine halfway down', tl: 'Patayin ang makina sa kalagitnaan' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Riding service brakes overheats drums/pads (brake fade), while rapid fanning depletes air brake tank pressure. Shifting to a low gear BEFORE the slope lets engine compression control speed safely.',
      tl: 'Ang tuloy-tuloy na pagtapak sa preno ay nagpapainit dito (brake fade), at ang mabilis na pagbomba ay umuubos ng air pressure. Laging mag-low gear BAGO lumusong.',
    },
  },
  {
    id: 'bc-04',
    categories: ['add-code', 'prof', 'non-prof'],
    transition: 'B-to-C',
    domain: 'laws-fines',
    lawCitation: 'LOI 229 / LTO Early Warning Device (EWD) Rule',
    ruleOfThumb: {
      en: 'Stalled Vehicle EWD Placement: At least 4 meters in FRONT (yellow) and 4 meters BEHIND (red).',
      tl: 'Paglalagay ng EWD: Hindi bababa sa 4 na metro sa HARAP at 4 na metro sa LIKOD ng nasirang sasakyan.',
    },
    prompt: {
      en: 'If your truck or motor vehicle breaks down along a roadway, where must you place the mandatory pair of triangular Early Warning Devices (EWD) under LOI 229?',
      tl: 'Kung masiraan ang iyong trak o sasakyan sa gilid ng kalsada, saan dapat ilagay ang pares ng tatsulok na Early Warning Device (EWD) sa ilalim ng LOI 229?',
    },
    options: [
      { id: 'A', en: 'Inside the rear windshield', tl: 'Sa loob ng likurang salamin' },
      { id: 'B', en: 'At least 4 meters in front and behind', tl: 'Hindi bababa sa 4m sa harap at likod' },
      { id: 'C', en: 'Directly touching the bumpers', tl: 'Nakadikit mismo sa mga bumper' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'LOI 229 mandates carrying a pair of reflectorized triangular EWDs and placing them at least 4 meters ahead and 4 meters behind a stalled vehicle (further on high-speed highways) so approaching drivers have time to react.',
      tl: 'Iniuutos ng LOI 229 ang paglalagay ng pares ng reflectorized EWD nang hindi bababa sa 4 na metro sa harap at likod ng nasirang sasakyan upang makita agad ng paparating na motorista.',
    },
  },
  {
    id: 'bc-05',
    categories: ['add-code', 'prof'],
    transition: 'B-to-C',
    domain: 'vehicle-safety',
    lawCitation: 'LTO Heavy Vehicle Air Brake Pre-Trip Standard',
    ruleOfThumb: {
      en: 'Air Brake Normal Pressure: 100–125 psi; Low-Pressure Warning triggers around 60 psi — NEVER move until pressure builds.',
      tl: 'Normal na Air Brake Pressure: 100–125 psi; babala sa ~60 psi — HUWAG umandar kung kulang ang hangin.',
    },
    prompt: {
      en: 'Before moving a heavy truck or bus equipped with air brakes (Code C/D), what must the driver verify on the air pressure gauge?',
      tl: 'Bago paandarin ang mabigat na trak o bus na gumagamit ng air brakes (Code C/D), ano ang dapat tiyakin ng drayber sa air pressure gauge?',
    },
    options: [
      { id: 'A', en: 'Air tank pressure is at 0 psi', tl: 'Walang laman (0 psi) ang tangke' },
      { id: 'B', en: '100–125 psi and low-pressure warning off', tl: '100–125 psi at patay ang warning buzzer' },
      { id: 'C', en: 'Emergency spring brakes disconnected', tl: 'Nakatanggal ang emergency spring brakes' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Air brake systems require adequate compressed air (100–125 psi) to release spring brakes and stop safely. Low air pressure (~60 psi) triggers warnings, and dropping to 20–45 psi locks the emergency spring brakes.',
      tl: 'Kailangan ng sapat na air pressure (100–125 psi) upang gumana nang ligtas ang air brakes. Kapag bumaba ito sa ~60 psi, tutunog ang babala.',
    },
  },
  {
    id: 'bc-06',
    categories: ['add-code', 'prof'],
    transition: 'B-to-C',
    domain: 'laws-fines',
    lawCitation: 'TRB Expressway Class 2 & Class 3 Lane Regulations',
    ruleOfThumb: {
      en: 'Heavy trucks & buses on expressways MUST keep to the outermost RIGHT lane (max 80 km/h).',
      tl: 'Ang malalaking trak at bus sa expressway ay DAPAT manatili sa pinakakanang linya (max 80 km/h).',
    },
    prompt: {
      en: 'On Philippine expressways, which lane and maximum speed limit apply to heavy trucks and buses (Class 2 & Class 3 vehicles)?',
      tl: 'Sa mga expressway sa Pilipinas, aling linya at pinakamataas na bilis ang umiiral para sa mga mabibigat na trak at bus (Class 2 at Class 3)?',
    },
    options: [
      { id: 'A', en: 'Leftmost lane up to 100 km/h', tl: 'Pinakakaliwang linya hanggang 100 km/h' },
      { id: 'B', en: 'Outermost right lane up to 80 km/h', tl: 'Pinakakanang linya hanggang 80 km/h' },
      { id: 'C', en: 'Emergency shoulder during rush hour', tl: 'Emergency shoulder tuwing rush hour' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Tollway safety rules mandate that heavy trucks and buses remain in the outermost right lane and never exceed 80 km/h to preserve safe stopping margins.',
      tl: 'Itinatakda ng mga patakaran sa expressway na ang mga trak at bus ay manatili sa pinakakanang linya at hindi lalampas sa 80 km/h.',
    },
  },

  // =========================================================================
  // 7. CDE RENEWAL — UPDATED LAWS, RA 10930 & DEMERIT SYSTEM (7 items)
  // =========================================================================
  {
    id: 'cde-01',
    categories: ['cde', 'non-prof', 'prof'],
    domain: 'laws-fines',
    lawCitation: 'RA 10930 Sec. 3 — 10-Year Driver’s License Validity',
    ruleOfThumb: {
      en: 'Zero traffic violations (0 demerit points) = 10-Year DL Validity; any demerit point = 5-Year Validity.',
      tl: 'Walang paglabag (0 demerit points) = 10-Taong Bisa ng Lisensya; may paglabag = 5-Taong Bisa.',
    },
    prompt: {
      en: 'Under Republic Act No. 10930, who qualifies for a 10-year validity period upon renewing their Driver’s License?',
      tl: 'Sa ilalim ng Republic Act No. 10930, sino ang kwalipikado para sa 10-taong bisa ng Driver’s License sa pag-renew?',
    },
    options: [
      { id: 'A', en: 'All drivers over 30 years old', tl: 'Lahat ng drayber na higit 30 anyos' },
      { id: 'B', en: 'Drivers with 0 demerit points and CDE pass', tl: 'Walang paglabag (0 demerit) at pumasa sa CDE' },
      { id: 'C', en: 'Drivers who pay double renewal fee', tl: 'Mga nagbayad ng dobleng renewal fee' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'RA 10930 grants a 10-year valid license upon renewal to drivers with zero recorded traffic violations (0 demerit points), while those with 1 or more demerit points receive a 5-year renewal.',
      tl: 'Binibigyang-gantimpala ng RA 10930 ang may 0 demerit points ng 10-taong lisensya sa pag-renew, habang ang may naitalang paglabag ay 5 taon lamang.',
    },
  },
  {
    id: 'cde-02',
    categories: ['cde', 'non-prof', 'prof'],
    domain: 'laws-fines',
    lawCitation: 'RA 10930 IRR — LTO Demerit Point System',
    ruleOfThumb: {
      en: 'Demerit Points: 10+ pts = Mandatory Reorientation Course; 40+ pts = License Revocation (2 years)!',
      tl: 'Demerit Points: 10+ puntos = Sapilitang Reorientation Course; 40+ puntos = Pagkansela ng Lisensya (2 taon)!',
    },
    prompt: {
      en: 'Under the LTO Demerit Point System implementing RA 10930, what happens if a driver accumulates 40 or more demerit points within their license validity period?',
      tl: 'Sa ilalim ng LTO Demerit Point System ng RA 10930, ano ang mangyayari kung ang isang drayber ay makakaipon ng 40 o higit pang demerit points?',
    },
    options: [
      { id: 'A', en: '₱500 administrative fee at renewal', tl: '₱500 na karagdagang bayad sa renewal' },
      { id: 'B', en: 'License revoked; disqualified for 2 years', tl: 'Kanselado ang lisensya; bawal mag-apply ng 2 taon' },
      { id: 'C', en: 'Points reset every January 1', tl: 'Nabubura ang puntos tuwing Enero 1' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Violations earn Light (1 pt), Less Grave (3 pts), or Grave (5 pts) demerits. Accumulating 10+ points requires a Driver’s Reorientation Course; reaching 40 points triggers license revocation for 2 years.',
      tl: 'Ang paglabag ay may Light (1 pt), Less Grave (3 pts), o Grave (5 pts). Ang 10+ puntos ay nangangailangan ng Reorientation Course; ang 40+ puntos ay nagreresulta sa pagkansela ng lisensya nang 2 taon.',
    },
  },
  {
    id: 'cde-03',
    categories: ['cde', 'non-prof', 'prof', 'tdc'],
    domain: 'laws-fines',
    lawCitation: 'RA 10913 — Anti-Distracted Driving Act (ADDA)',
    ruleOfThumb: {
      en: 'RA 10913: No handheld phone use while driving OR stopped at a red light; GPS mount must stay within 4 inches of dashboard.',
      tl: 'RA 10913: Bawal hawakan ang cellphone habang nagmamaneho o nakahinto sa red light; ang GPS mount ay max 4 pulgada mula sa dashboard.',
    },
    prompt: {
      en: 'Under RA 10913 (Anti-Distracted Driving Act), is a driver legally allowed to read or send a text message on a handheld phone while temporarily stopped at a red traffic light?',
      tl: 'Sa ilalim ng RA 10913, legal bang pinapayagan ang drayber na magbasa o mag-text sa cellphone habang pansamantalang nakahinto sa pulang traffic light?',
    },
    options: [
      { id: 'A', en: 'Yes, since wheels are not moving', tl: 'Oo, dahil hindi gumagalaw ang gulong' },
      { id: 'B', en: 'No, banned even while stopped at red lights', tl: 'Hindi, bawal kahit nakahinto sa red light' },
      { id: 'C', en: 'Yes, if under 10 seconds', tl: 'Oo, kung mababa sa 10 segundo' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'RA 10913 explicitly bans holding or using mobile devices while driving OR temporarily stopped at a red light/intersection. Hands-free mounts are allowed only within 4 inches of the dashboard line of sight.',
      tl: 'Mahigpit na ipinagbabawal ng RA 10913 ang paggamit ng cellphone habang nagmamaneho o nakahinto sa red light. Pinapayagan lamang ang hands-free GPS mount sa loob ng 4 pulgada mula sa dashboard.',
    },
  },
  {
    id: 'cde-04',
    categories: ['cde', 'non-prof', 'prof'],
    domain: 'laws-fines',
    lawCitation: 'LTO Citizen’s Charter — Advance License Renewal Window',
    ruleOfThumb: {
      en: 'You may renew your Driver’s License up to 60 days BEFORE its expiration date on your birthday.',
      tl: 'Maaaring mag-renew ng Driver’s License nang hanggang 60 araw BAGO ang petsa ng pagkapaso nito.',
    },
    prompt: {
      en: 'How early before the expiration date may a holder renew an active Philippine Driver’s License at an LTO office?',
      tl: 'Gaano kaaga bago ang petsa ng pagkapaso maaaring mag-renew ng aktibong Driver’s License sa tanggapan ng LTO?',
    },
    options: [
      { id: 'A', en: 'Only on the exact date of expiration', tl: 'Sa mismong petsa lamang ng pagkapaso' },
      { id: 'B', en: 'Up to 60 days prior to the expiration date', tl: 'Hanggang 60 araw bago ang petsa ng pagkapaso' },
      { id: 'C', en: 'Up to 1 year in advance', tl: 'Hanggang 1 taon nang mas maaga' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Under LTO renewal rules, drivers may process license renewal up to 60 days before their license expiration date (their birthday) once they secure a medical certificate and CDE Certificate.',
      tl: 'Ayon sa patakaran ng LTO, maaaring mag-renew ng lisensya nang hanggang 60 araw bago ang petsa ng pagkapaso kapag mayroon nang medical certificate at CDE Certificate.',
    },
  },
  {
    id: 'cde-05',
    categories: ['cde', 'non-prof', 'prof'],
    domain: 'laws-fines',
    lawCitation: 'RA 10586 — Field Sobriety & Breath Analyzer Refusal',
    ruleOfThumb: {
      en: 'Refusing the mandatory breath analyzer / sobriety test under RA 10586 = AUTOMATIC license confiscation & revocation!',
      tl: 'Ang pagtanggi sa breath analyzer o sobriety test sa RA 10586 = AWTOMATIKONG pagkumpiska at pagkansela ng lisensya!',
    },
    prompt: {
      en: 'Under RA 10586, what happens if a driver apprehended on probable cause of drunk driving refuses to take the mandatory alcohol breath analyzer test?',
      tl: 'Sa ilalim ng RA 10586, ano ang parusa kung ang drayber na pinaghihinalaang lasing ay tumangging sumailalim sa alcohol breath analyzer test?',
    },
    options: [
      { id: 'A', en: 'Released with a written reminder', tl: 'Papalayain na may paalala lamang' },
      { id: 'B', en: 'Automatic license confiscation and revocation', tl: 'Awtomatikong kumpiska at kanselasyon ng lisensya' },
      { id: 'C', en: '₱300 traffic citation ticket only', tl: '₱300 na tiket lamang' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Section 8 of RA 10586 imposes immediate confiscation and automatic revocation of the driver’s license upon any driver who refuses mandatory field sobriety or alcohol/drug testing.',
      tl: 'Itinatakda ng Section 8 ng RA 10586 ang agarang pagkumpiska at awtomatikong pagkansela ng lisensya sa sinumang tatanggi sa mandatory alcohol/drug testing.',
    },
  },
  {
    id: 'cde-06',
    categories: ['cde', 'non-prof', 'prof'],
    domain: 'laws-fines',
    lawCitation: 'RA 10930 / LTO Delinquent License Policy',
    ruleOfThumb: {
      en: 'Expired MORE than 2 years = Delinquent License (retake both written & practical exams).',
      tl: 'Paso nang HIGIT sa 2 taon = Delinquent License (kailangang muling kumuha ng written at practical exam).',
    },
    prompt: {
      en: 'What additional requirement applies when renewing a Philippine Driver’s License that has been expired for more than two (2) years?',
      tl: 'Anong karagdagang rekisito ang kailangan kapag nagre-renew ng Driver’s License na paso nang mahigit dalawang (2) taon?',
    },
    options: [
      { id: 'A', en: 'Just pay a ₱50 late fee', tl: 'Magbayad lamang ng ₱50 late fee' },
      { id: 'B', en: 'Pay penalties and retake written & practical exams', tl: 'Magmulta at kumuha muli ng written at practical exam' },
      { id: 'C', en: 'Revert to a Student Permit for 5 years', tl: 'Babalik sa Student Permit nang 5 taon' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Licenses expired for more than 2 years (up to 10 years) are delinquent and require retaking both the automated theoretical exam and practical test. Expired 10+ years requires applying anew.',
      tl: 'Ang lisensyang paso nang mahigit 2 taon ay delinquent at kailangang muling pumasa sa theoretical at practical exam ng LTO. Kung 10 taon o higit pa, kailangang mag-apply muli bilang bago.',
    },
  },
  {
    id: 'cde-07',
    categories: ['cde', 'non-prof', 'prof'],
    domain: 'laws-fines',
    lawCitation: 'RA 10930 — Periodic Medical Exam (PME) for 10-Year Licenses',
    ruleOfThumb: {
      en: '10-Year License Holders must submit Periodic Medical Exams on the 4th and 7th year from issuance.',
      tl: 'Ang may 10-taong lisensya ay dapat magsumite ng Periodic Medical Exam sa ika-4 at ika-7 taon.',
    },
    prompt: {
      en: 'For drivers granted a 10-year valid Driver’s License under RA 10930, when must they submit Periodic Medical Examinations (PME) to LTO?',
      tl: 'Para sa mga drayber na nabigyan ng 10-taong lisensya sa ilalim ng RA 10930, kailan sila kailangang magsumite ng Periodic Medical Examination (PME)?',
    },
    options: [
      { id: 'A', en: 'Every 6 months', tl: 'Tuwing 6 na buwan' },
      { id: 'B', en: 'On the 4th and 7th year', tl: 'Sa ika-4 at ika-7 taon' },
      { id: 'C', en: 'Only upon 10th-year renewal', tl: 'Sa ika-10 taong pag-renew lamang' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Under RA 10930 guidelines, 5-year license holders take a Periodic Medical Exam on the 3rd year, while 10-year license holders take it on the 4th and 7th years.',
      tl: 'Ayon sa RA 10930, ang may 5-taong lisensya ay may PME sa ika-3 taon, samantalang ang may 10-taong lisensya ay sa ika-4 at ika-7 taon.',
    },
  },

  // =========================================================================
  // 8. EXTENDED LTMS CORE BANK (5 additional high-yield items -> 60 TOTAL)
  // =========================================================================
  {
    id: 'core-01',
    categories: ['non-prof', 'prof', 'tdc', 'cde'],
    domain: 'right-of-way',
    lawCitation: 'RA 4136 Sec. 42(b) — Left Turn Right of Way',
    ruleOfThumb: {
      en: 'Turning LEFT across traffic? ALWAYS yield to oncoming vehicles going straight!',
      tl: 'Lilikong PAKALIWA? LAGING magbigay-daan sa mga kasalubong na sasakyang didiretso!',
    },
    prompt: {
      en: 'When preparing to make a left turn at a green light without a dedicated green left-turn arrow, to whom must you yield the right of way?',
      tl: 'Kapag liliko pakaliwa sa berdeng ilaw na walang nakalaang berdeng palasong pakaliwa, kanino ka dapat magbigay-daan?',
    },
    options: [
      { id: 'A', en: 'No one; left turns have priority', tl: 'Wala; mauuna ang liliko pakaliwa' },
      { id: 'B', en: 'Oncoming traffic and crossing pedestrians', tl: 'Mga kasalubong na sasakyan at pedestrian' },
      { id: 'C', en: 'Trucks and buses only', tl: 'Sa mga trak at bus lamang' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'A driver turning left must yield to all oncoming traffic close enough to pose a hazard, plus pedestrians crossing the street you are entering.',
      tl: 'Ang drayber na liliko pakaliwa ay dapat magbigay-daan sa lahat ng kasalubong na sasakyan at sa mga pedestrian sa tawirang papasukan.',
    },
  },
  {
    id: 'core-02',
    categories: ['non-prof', 'prof', 'tdc', 'cde'],
    domain: 'signs',
    lawCitation: 'DPWH Traffic Signal Standards — Flashing Red vs Flashing Yellow',
    ruleOfThumb: {
      en: 'Flashing RED = Treat as a STOP sign. Flashing YELLOW = Slow down & proceed with caution.',
      tl: 'Kumikislap na PULA = Katumbas ng STOP sign. Kumikislap na DILAW = Magpabagal at mag-ingat.',
    },
    prompt: {
      en: 'Late at night, you approach an intersection where the traffic light is FLASHING RED continuously. What must you do?',
      tl: 'Sa dis-oras ng gabi, papalapit ka sa interseksyong KUMIKISLAP NANG PULA ang ilaw trapiko. Ano ang dapat mong gawin?',
    },
    options: [
      { id: 'A', en: 'Full stop, check traffic, go when safe', tl: 'Ganap na huminto at umandar kapag ligtas' },
      { id: 'B', en: 'Slow down slightly and cross', tl: 'Magpabagal nang kaunti at tumawid' },
      { id: 'C', en: 'Wait until light turns solid green', tl: 'Maghintay hanggang maging berde' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'A flashing red signal carries the exact same legal meaning as a STOP sign: come to a complete stop, yield to cross traffic and pedestrians, and proceed when safe.',
      tl: 'Ang kumikislap na pulang ilaw ay katumbas ng STOP sign: kinakailangan ang kumpletong paghinto bago tumawid kapag malinis na ang daan.',
    },
  },
  {
    id: 'core-03',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'vehicle-safety',
    lawCitation: 'Filipino Driver’s Manual — Hazard Lights in Heavy Rain',
    ruleOfThumb: {
      en: 'Do NOT use hazard lights while moving in heavy rain — use low-beam headlights instead!',
      tl: 'HUWAG gamitin ang hazard lights habang umaandar sa ulan — gumamit ng low-beam headlights!',
    },
    prompt: {
      en: 'When driving through heavy downpour or dense fog on a Philippine highway, which lighting setup is safest and legally proper?',
      tl: 'Kapag nagmamaneho sa malakas na ulan o makapal na hamog sa highway, aling paggamit ng ilaw ang pinakaligtas at tama?',
    },
    options: [
      { id: 'A', en: 'Hazard lights while driving 60 km/h', tl: 'Hazard lights habang umaandar ng 60 km/h' },
      { id: 'B', en: 'Low-beam headlights (hazards only if stopped)', tl: 'Low-beam headlights (hazard kapag nakahinto lang)' },
      { id: 'C', en: 'High-beam headlights in thick fog', tl: 'High-beam headlights sa makapal na hamog' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Using hazard lights while moving confuses drivers behind you and disables turn signals. High beams reflect off rain/fog and worsen glare. Low-beam headlights ensure visibility safely.',
      tl: 'Ang paggamit ng hazard lights habang umaandar ay nakalilito at nagpapatigil sa turn signals. Gumamit ng low-beam headlights sa ulan o hamog.',
    },
  },
  {
    id: 'core-04',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'signs',
    lawCitation: 'DPWH Pavement Markings — Yellow Box Junction',
    ruleOfThumb: {
      en: 'Yellow Box Junction: NEVER enter unless your exit beyond the intersection is completely clear!',
      tl: 'Yellow Box Junction: HUWAG pumasok maliban kung maluwag na ang lalabasan mo sa kabilang dulo!',
    },
    prompt: {
      en: 'What is the strict rule when approaching a large painted Yellow Box (criss-cross grid) inside a busy intersection?',
      tl: 'Ano ang mahigpit na patakaran kapag papalapit sa malaking Yellow Box sa gitna ng abalang interseksyon?',
    },
    options: [
      { id: 'A', en: 'Enter and wait if light is green', tl: 'Pumasok at maghintay basta berde ang ilaw' },
      { id: 'B', en: 'Do not enter unless exit lane is clear', tl: 'Huwag pumasok kung hindi maluwag ang labasan' },
      { id: 'C', en: 'Use as a passenger loading zone', tl: 'Gamitin bilang sakayan o babaan' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'The Yellow Box enforces "Keep Intersection Open" to prevent gridlock. Getting trapped inside blocks perpendicular traffic and constitutes an Obstruction violation.',
      tl: 'Ang Yellow Box ay nagpapatupad ng "Keep Intersection Open" upang hindi magkabuhol-buhol ang trapiko. Ang paghinto sa loob nito ay paglabag na Obstruction.',
    },
  },
  {
    id: 'core-05',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'right-of-way',
    lawCitation: 'RA 4136 — Traffic Control Priority Hierarchy',
    ruleOfThumb: {
      en: 'Priority Hierarchy: Traffic Enforcer > Traffic Lights > Road Signs > Pavement Markings.',
      tl: 'Antas ng Pagsunod: Traffic Enforcer > Traffic Light > Road Signs > Guhit sa Kalsada.',
    },
    prompt: {
      en: 'You approach an intersection where the traffic light is GREEN, but a uniformed traffic enforcer standing in the center signals you to STOP. What must you do?',
      tl: 'Papalapit ka sa interseksyong BERDE ang traffic light, ngunit ang traffic enforcer sa gitna ay sumenyas upang HUMINTO ka. Ano ang dapat mong gawin?',
    },
    options: [
      { id: 'A', en: 'Follow the green light around enforcer', tl: 'Sundin ang berdeng ilaw at umiwas' },
      { id: 'B', en: 'Obey the traffic enforcer and stop', tl: 'Sundin ang traffic enforcer at huminto' },
      { id: 'C', en: 'Honk and point at the green light', tl: 'Bumusina at ituro ang berdeng ilaw' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Traffic control follows a strict legal hierarchy: 1) Authorized Traffic Officer/Enforcer, 2) Traffic Signal Lights, 3) Traffic Signs, 4) Pavement Markings. Always obey the enforcer.',
      tl: 'May malinaw na antas ng pagsunod sa trapiko: 1) Traffic Enforcer, 2) Traffic Light, 3) Road Signs, 4) Guhit sa Kalsada. Laging sundin ang enforcer.',
    },
  },
];
