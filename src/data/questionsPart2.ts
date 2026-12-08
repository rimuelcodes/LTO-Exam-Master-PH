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
      { id: 'A', en: 'Side mirrors alone completely eliminate blind spots on modern cars.', tl: 'Ganap na tinatanggal ng side mirrors ang lahat ng blind spots sa mga bagong kotse.' },
      { id: 'B', en: 'Enclosed roof pillars and rear-quarter zones can hide entire motorcycles or adjacent cars; you must signal, check mirrors, and do a shoulder check.', tl: 'Maaaring matakpan ng mga poste at gilid-likuran ang buong motorsiklo o katabing sasakyan; dapat mag-signal, tumingin sa salamin, at mag-shoulder check.' },
      { id: 'C', en: 'Honking twice automatically clears your blind spot.', tl: 'Ang dalawang busina ay awtomatikong naglilinis ng blind spot.' },
      { id: 'D', en: 'Cars are wider so motorcycles must always yield when you change lanes.', tl: 'Mas malapad ang kotse kaya laging motorsiklo ang dapat umiwas.' },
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
      { id: 'A', en: 'Turn the front wheels sharply to the LEFT (away from the curb), so the rear of the right tire catches the curb if the car rolls back.', tl: 'Ikabig nang sagad PAKALIWA (palayo sa bangketa) upang sumandal sa bangketa ang gulong kung sakaling umatras ang kotse.' },
      { id: 'B', en: 'Turn the front wheels sharply to the RIGHT (toward the curb).', tl: 'Ikabig nang sagad PAKANAN (papunta sa bangketa).' },
      { id: 'C', en: 'Keep the front wheels completely straight.', tl: 'Panatilihing tuwid na tuwid ang unahang gulong.' },
      { id: 'D', en: 'Leave the transmission in Neutral with wheels straight.', tl: 'Iwanang naka-Neutral ang kambyo nang tuwid ang gulong.' },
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
      { id: 'A', en: 'Stare exclusively at the backup camera screen while reversing quickly.', tl: 'Tumingin lamang sa backup camera screen habang mabilis na umaatras.' },
      { id: 'B', en: 'Check all around first, reverse slowly while turning your head to look through the rear glass and mirrors, and monitor the front fender swing.', tl: 'Suriin muna ang paligid, umatras nang mabagal habang lumilingon sa likod at mga salamin, at bantayan ang pag-ikot ng unahang fender.' },
      { id: 'C', en: 'Reverse into the main avenue first before checking oncoming vehicles.', tl: 'Umatras muna papunta sa kalsada bago tingnan ang mga paparating na sasakyan.' },
      { id: 'D', en: 'Accelerate quickly so the maneuver finishes sooner.', tl: 'Bilisan ang pag-atras upang matapos agad.' },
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
      { id: 'A', en: 'On the front passenger seat sitting on an adult’s lap.', tl: 'Sa unahang upuan habang kandong ng matanda.' },
      { id: 'B', en: 'In the rear seat properly secured in an age-, height-, and weight-appropriate Child Restraint System (CRS).', tl: 'Sa likurang upuan na nakakabit nang maayos sa tamang Child Restraint System (CRS) o child car seat.' },
      { id: 'C', en: 'In the front seat as long as the passenger airbag is turned on.', tl: 'Sa unahang upuan basta nakabukas ang passenger airbag.' },
      { id: 'D', en: 'Anywhere in the cabin if the trip is under 5 kilometers.', tl: 'Kahit saan sa loob ng kotse kung mas maikli sa 5 kilometro ang biyahe.' },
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
      { id: 'A', en: 'Use it for cruising at 60 km/h to avoid trucks.', tl: 'Gamitin ito sa pagtakbo ng 60 km/h upang makaiwas sa mga trak.' },
      { id: 'B', en: 'Use it strictly as an overtaking lane, then safely return to the middle or right cruising lane once clear.', tl: 'Gamitin lamang ito bilang overtaking lane, at bumalik nang ligtas sa gitna o kanang linya pagkatapos makalagpas.' },
      { id: 'C', en: 'Stop there briefly if you need to check GPS directions.', tl: 'Huminto roon nang saglit kung kailangang tingnan ang GPS.' },
      { id: 'D', en: 'It has no speed limit for private sedans.', tl: 'Walang speed limit doon para sa mga pribadong kotse.' },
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
      { id: 'A', en: 'You may leave your car parked for 15 minutes if you turn on hazard lights.', tl: 'Maaari mong iwanan ang sasakyan nang 15 minuto basta nakabukas ang hazard lights.' },
      { id: 'B', en: 'You may stop momentarily to load or unload passengers while remaining at the wheel, but you cannot park or leave the vehicle unattended.', tl: 'Maaaring huminto nang saglit upang magsakay o magbaba habang nasa manibela, ngunit bawal pumarada o iwanan ang sasakyan.' },
      { id: 'C', en: 'Parking is allowed on weekends and holidays.', tl: 'Pinapayagan ang pagparada tuwing Sabado, Linggo, at holiday.' },
      { id: 'D', en: 'You cannot even stop for a red traffic light.', tl: 'Bawal kahit huminto sa pulang traffic light.' },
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
      { id: 'D', en: 'Any motorcycle capable of reaching 80 km/h', tl: 'Kahit anong motorsiklong kaya ang 80 km/h' },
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
      { id: 'A', en: 'Construction hard hats or bicycle helmets for short barangay rides.', tl: 'Hard hat ng construction o helmet ng bisikleta para sa malapitang biyahe.' },
      { id: 'B', en: 'Standard protective motorcycle helmets bearing the DTI Philippine Standard (PS) mark or ICC sticker, properly strapped.', tl: 'Karaniwang proteksyong helmet ng motorsiklo na may markang PS o ICC sticker mula sa DTI at nakasara nang maayos ang strap.' },
      { id: 'C', en: 'Only the rider needs a helmet; the back-rider is exempt below 40 km/h.', tl: 'Ang drayber lamang ang kailangang mag-helmet; libre ang angkas kung mababa sa 40 km/h.' },
      { id: 'D', en: 'Novelty half-shell skull caps without chin straps.', tl: 'Mga manipis na novelty helmet kahit walang chin strap.' },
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
      { id: 'A', en: 'When seated in front of the rider holding onto the handlebars.', tl: 'Kapag nakaupo sa harap ng drayber at nakahawak sa manibela.' },
      { id: 'B', en: 'Only when the child’s feet can reach the standard foot pegs, arms can wrap around and grasp the rider’s waist, AND the child wears a standard protective helmet.', tl: 'Kapag abot ng paa ng bata ang standard foot pegs, kayang yakapin ng braso ang baywang ng drayber, AT nakasuot ng tamang protective helmet.' },
      { id: 'C', en: 'When tied to the rider using a blanket or shawl.', tl: 'Kapag nakatali sa drayber gamit ang kumot o alampay.' },
      { id: 'D', en: 'Whenever the motorcycle stays under 30 km/h on national highways.', tl: 'Basta hindi lalampas sa 30 km/h ang takbo sa national highway.' },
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
      { id: 'A', en: 'Stomp exclusively on the rear brake pedal to avoid flipping over.', tl: 'Gamitin lamang ang rear brake upang hindi tumaob.' },
      { id: 'B', en: 'Apply BOTH front and rear brakes progressively (front brake supplies ~70% of stopping power) while keeping the bike upright.', tl: 'Gamitin nang sabay at dahan-dahan ang PAREHONG front at rear brake (~70% ng lakas ay mula sa front brake) habang nakatuwid ang motorsiklo.' },
      { id: 'C', en: 'Squeeze only the front brake abruptly while leaned over in a sharp curve.', tl: 'Biglang pigain ang front brake lamang habang nakahilig sa kurbada.' },
      { id: 'D', en: 'Turn off the ignition switch instead of using the brakes.', tl: 'Patayin ang susi ng makina sa halip na gumamit ng preno.' },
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
      { id: 'A', en: 'Weave rapidly between moving lanes at high speed to stay ahead.', tl: 'Mabilis na sumingit-singit sa gitna ng umaandar na mga sasakyan.' },
      { id: 'B', en: 'Ride in the center oily strip directly behind trucks.', tl: 'Pumuwesto sa madulas na gitnang bahagi ng linya sa likod ng trak.' },
      { id: 'C', en: 'Use designated motorcycle lanes where marked, position yourself visibly away from car blind spots, and keep headlights on.', tl: 'Gumamit ng nakalaang motorcycle lane kung mayroon, pumuwesto nang kita sa salamin ng ibang sasakyan, at panatilihing bukas ang headlight.' },
      { id: 'D', en: 'Ride along the pedestrian sidewalk during traffic congestion.', tl: 'Dumaan sa bangketa ng mga tao kapag masikip ang trapiko.' },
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
      { id: 'A', en: 'Enter at maximum speed and brake hard midway through the apex.', tl: 'Pumasok nang mabilis at biglang pumreno sa gitna ng kurbada.' },
      { id: 'B', en: 'Reduce speed BEFORE entering the curve, use gentle counter-steering, look through the exit, and avoid sudden braking mid-lean.', tl: 'Magpabagal BAGO pumasok sa kurbada, gumamit ng banayad na counter-steering, tumingin sa labasan ng kurbada, at iwasan ang biglaang preno habang nakahilig.' },
      { id: 'C', en: 'Shift to neutral and coast with feet dangling off the pegs.', tl: 'Mag-neutral habang lumiliko at ibaba ang mga paa.' },
      { id: 'D', en: 'Cross into the oncoming lane to flatten the curve.', tl: 'Lumipat sa kabilang linya ng kasalubong.' },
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
      { id: 'A', en: 'Directly outside the driver’s left window.', tl: 'Sa labas mismo ng kaliwang bintana ng drayber.' },
      { id: 'B', en: 'Along the entire right (passenger) side extending diagonally backward across adjacent lanes, plus directly in front and behind.', tl: 'Sa buong kanang (passenger) bahagi na umaabot nang pahilis sa mga katabing linya, pati na rin sa harap mismo at likuran.' },
      { id: 'C', en: 'Heavy trucks have no blind spots because the cab sits higher.', tl: 'Walang blind spot ang malalaking trak dahil mataas ang upuan ng drayber.' },
      { id: 'D', en: 'Only the top roof area above the cargo container.', tl: 'Ang bubong lamang ng lalagyan ng kargamento.' },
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
      { id: 'A', en: 'The rear wheels follow a tighter inner path than the front wheels; turn slowly, keep the right side closed against squeezing motorcycles, and swing into the cross street as needed.', tl: 'Mas maikli at papasok ang daan ng likurang gulong kaysa sa unahan; lumiko nang mabagal, isara ang kanang gilid upang walang sumingit, at kunin ang tamang lapad sa lilikuang kalye.' },
      { id: 'B', en: 'The rear wheels always drift wider to the outside of the turn than the front wheels.', tl: 'Laging mas malawak sa labas ang daan ng likurang gulong.' },
      { id: 'C', en: 'Swing far into the left lane BEFORE the intersection leaving an open gap on your right.', tl: 'Lumipat agad pakaliwa BAGO ang kanto at mag-iwan ng maluwag na puwang sa kanan.' },
      { id: 'D', en: 'Accelerate quickly around the corner so the trailer straightens out.', tl: 'Bilisan ang pagliko upang agad na tumuwid ang trailer.' },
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
      { id: 'A', en: 'Shift into Neutral to save fuel and hold the foot brake continuously all the way down.', tl: 'Mag-neutral upang makatipid sa krudo at diinan nang tuloy-tuloy ang preno.' },
      { id: 'B', en: 'Select a low gear BEFORE starting the descent to utilize engine/exhaust braking, and apply controlled snub braking rather than riding the pedal.', tl: 'Maglagay sa mababang kambyo BAGO lumusong upang gumamit ng engine/exhaust brake, at gamitin ang kontroladong preno sa halip na tuloy-tuloy na pagtapak.' },
      { id: 'C', en: 'Turn off the engine halfway down to cool the air compressor.', tl: 'Patayin ang makina sa kalagitnaan ng lusong.' },
      { id: 'D', en: 'Pump the air brake pedal rapidly 20 times in a row.', tl: 'Bombahin nang mabilis ang air brake nang 20 beses na sunod-sunod.' },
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
      { id: 'A', en: 'Inside the rear windshield so they do not get stolen.', tl: 'Sa loob ng likurang salamin upang hindi manakaw.' },
      { id: 'B', en: 'At least 4 meters in front and 4 meters behind the stalled vehicle facing approaching traffic (and further back on expressways).', tl: 'Hindi bababa sa 4 na metro sa harap at 4 na metro sa likod ng nasirang sasakyan na nakaharap sa paparating na trapiko.' },
      { id: 'C', en: 'Placed directly touching the front and rear bumpers.', tl: 'Nakatabi mismo nang nakadikit sa harap at likod na bumper.' },
      { id: 'D', en: 'Only 1 meter behind the vehicle using tree branches instead.', tl: '1 metro lamang sa likod gamit ang mga sanga ng puno.' },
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
      { id: 'A', en: 'That the air tank pressure is completely empty (0 psi) for softer braking.', tl: 'Na walang laman (0 psi) ang tangke ng hangin.' },
      { id: 'B', en: 'That air pressure has built up to normal operating range (typically 100–125 psi) and the low-pressure warning buzzer/light is off.', tl: 'Na umabot na sa normal na presyon (100–125 psi) at nakapatay na ang low-pressure warning light o buzzer.' },
      { id: 'C', en: 'That the emergency spring brakes are disconnected.', tl: 'Na nakatanggal ang emergency spring brakes.' },
      { id: 'D', en: 'Air pressure gauges only need to be checked once a month.', tl: 'Isang beses sa isang buwan lamang kailangang tingnan.' },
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
      { id: 'A', en: 'Leftmost lane at up to 100 km/h.', tl: 'Pinakakaliwang linya hanggang 100 km/h.' },
      { id: 'B', en: 'Outermost right (slow) lane with a maximum speed of 80 km/h (unless posted lower).', tl: 'Pinakakanang linya na may pinakamataas na bilis na 80 km/h (maliban kung may mas mababang karatula).' },
      { id: 'C', en: 'Emergency shoulder lane during rush hour.', tl: 'Emergency shoulder lane tuwing rush hour.' },
      { id: 'D', en: 'Any lane they prefer as long as hazard lights are blinking.', tl: 'Kahit anong linya basta nakabukas ang hazard lights.' },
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
      { id: 'A', en: 'All applicants over 30 years old regardless of violation record.', tl: 'Lahat ng aplikanteng higit sa 30 taong gulang anuman ang tala ng paglabag.' },
      { id: 'B', en: 'Drivers who have committed ZERO traffic violations (0 demerit points) during their previous license validity period and pass the CDE validation exam.', tl: 'Mga drayber na WALANG naitalang paglabag sa batas-trapiko (0 demerit points) sa nakaraang bisa ng lisensya at nakapasa sa CDE exam.' },
      { id: 'C', en: 'Drivers who pay double the standard LTO renewal fee.', tl: 'Mga drayber na magbabayad nang doble sa bayad sa pag-renew.' },
      { id: 'D', en: 'Only Professional Driver’s License holders.', tl: 'Mga may hawak lamang ng Professional Driver’s License.' },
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
      { id: 'A', en: 'A simple ₱500 administrative fee is added at renewal.', tl: 'Magdadagdag lamang ng ₱500 na bayad sa pag-renew.' },
      { id: 'B', en: 'The driver’s license is REVOKED, and the holder is disqualified from applying for a new license for at least 2 years.', tl: 'KAKANSALAHIN (revoked) ang lisensya at hindi maaaring mag-apply ng bagong lisensya sa loob ng hindi bababa sa 2 taon.' },
      { id: 'C', en: 'Demerit points automatically reset to zero every January 1st.', tl: 'Awtomatikong nabubura ang demerit points tuwing Enero 1.' },
      { id: 'D', en: 'Only the vehicle registration is suspended for 30 days.', tl: 'Ang rehistro lamang ng sasakyan ang masususpinde nang 30 araw.' },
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
      { id: 'A', en: 'Yes, because the vehicle wheels are not moving.', tl: 'Oo, dahil hindi gumagalaw ang mga gulong ng sasakyan.' },
      { id: 'B', en: 'No — the ban covers both moving vehicles and vehicles temporarily stopped at traffic lights or intersections.', tl: 'Hindi — saklaw ng pagbabawal ang parehong umaandar na sasakyan at ang pansamantalang nakahinto sa traffic light o interseksyon.' },
      { id: 'C', en: 'Yes, as long as the message takes less than 10 seconds.', tl: 'Oo, basta mas mababa sa 10 segundo ang pag-text.' },
      { id: 'D', en: 'Yes, if the car has tinted windows.', tl: 'Oo, kung madilim ang tint ng mga bintana.' },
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
      { id: 'D', en: 'Only after the license has already expired', tl: 'Pagkatapos lamang na mapaso ang lisensya' },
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
      { id: 'A', en: 'The officer must release the driver with a written reminder.', tl: 'Dapat palayain ng enforcer ang drayber na may paalala lamang.' },
      { id: 'B', en: 'Automatic confiscation and revocation of the driver’s license, in addition to other statutory penalties.', tl: 'Awtomatikong pagkumpiska at pagkansela ng lisensya, bukod pa sa iba pang parusa ng batas.' },
      { id: 'C', en: 'A ₱300 traffic citation ticket only.', tl: 'Isang ₱300 na tiket lamang.' },
      { id: 'D', en: 'The driver may take the test at home the next morning.', tl: 'Maaaring gawin ang pagsusuri sa bahay kinabukasan.' },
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
      { id: 'A', en: 'No exam is needed; just pay a ₱50 late fee.', tl: 'Hindi kailangan ng exam; magbayad lamang ng ₱50 na multa.' },
      { id: 'B', en: 'The license is delinquent; the holder must pay penalties and retake both the LTO Theoretical and Practical driving examinations.', tl: 'Itinuturing itong delinquent; kailangang magbayad ng multa at muling kumuha ng parehong Theoretical at Practical driving exam sa LTO.' },
      { id: 'C', en: 'The driver must permanently revert to a Student Permit for 5 years.', tl: 'Permanenteng babalik sa Student Permit nang 5 taon.' },
      { id: 'D', en: 'Only a barangay clearance is needed to reactivate it.', tl: 'Barangay clearance lamang ang kailangan.' },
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
      { id: 'A', en: 'Every 6 months without exception.', tl: 'Tuwing 6 na buwan.' },
      { id: 'B', en: 'On the 4th and 7th year from license issuance (within 60 days prior to their birthday).', tl: 'Sa ika-4 at ika-7 taon mula sa pag-isyu ng lisensya (sa loob ng 60 araw bago ang kaarawan).' },
      { id: 'C', en: 'Never again until the 10th year expires.', tl: 'Hindi na kailanman hanggang matapos ang ika-10 taon.' },
      { id: 'D', en: 'Only if they change home address.', tl: 'Kung lilipat lamang ng tirahan.' },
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
      { id: 'A', en: 'No one; turning left takes priority over oncoming cars.', tl: 'Wala; mas may priyoridad ang lumiliko pakaliwa.' },
      { id: 'B', en: 'All oncoming vehicles traveling straight or turning right, as well as pedestrians crossing the destination street.', tl: 'Sa lahat ng kasalubong na sasakyang dumidiretso o kumakanan, at sa mga taong tumatawid sa kalyeng papasukan mo.' },
      { id: 'C', en: 'Only to trucks and buses approaching from the opposite lane.', tl: 'Sa mga trak at bus lamang na kasalubong.' },
      { id: 'D', en: 'Only to vehicles behind you.', tl: 'Sa mga sasakyan lamang sa likuran mo.' },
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
      { id: 'A', en: 'Treat it as a STOP sign: come to a complete halt, check cross traffic, and proceed only when safe.', tl: 'Ituring itong STOP sign: huminto nang ganap, suriin ang trapiko sa magkabilang panig, at umandar lamang kapag ligtas.' },
      { id: 'B', en: 'Slow down slightly without stopping and cross immediately.', tl: 'Magpabagal nang kaunti nang hindi humihinto at tumawid agad.' },
      { id: 'C', en: 'Wait indefinitely until the light turns solid green.', tl: 'Maghintay hanggang maging berde ang ilaw.' },
      { id: 'D', en: 'Make an immediate U-turn because the intersection is closed.', tl: 'Mag-U-turn agad dahil sarado ang interseksyon.' },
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
      { id: 'A', en: 'Turn on hazard blinkers while continuing to drive at 60 km/h.', tl: 'Buksan ang hazard lights habang patuloy na umaandar nang 60 km/h.' },
      { id: 'B', en: 'Turn on low-beam headlights (and fog lamps if equipped); reserve hazard lights strictly for stopped/stalled emergencies.', tl: 'Buksan ang low-beam headlights (at fog lamps kung mayroon); ilaan lamang ang hazard lights kapag nakahinto o nasiraan.' },
      { id: 'C', en: 'Use high-beam headlights to cut through thick fog.', tl: 'Gamitin ang high-beam headlights sa makapal na hamog.' },
      { id: 'D', en: 'Keep all lights off to prevent reflections.', tl: 'Patayin lahat ng ilaw.' },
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
      { id: 'A', en: 'Enter and wait inside the yellow box as long as the light is green.', tl: 'Pumasok at maghintay sa loob ng yellow box basta berde ang ilaw.' },
      { id: 'B', en: 'Do not enter the yellow box unless the lane beyond the intersection is clear enough for your vehicle to exit completely without stopping inside.', tl: 'Huwag pumasok sa yellow box maliban kung maluwag na ang kabilang dulo upang tuluyang makalabas nang hindi hihinto sa loob.' },
      { id: 'C', en: 'Use the yellow box as a loading zone for passengers.', tl: 'Gamitin ang yellow box bilang babaan ng pasahero.' },
      { id: 'D', en: 'Only heavy trucks are prohibited from stopping inside.', tl: 'Mga malalaking trak lamang ang bawal huminto sa loob.' },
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
      { id: 'A', en: 'Follow the green traffic light and drive carefully around the enforcer.', tl: 'Sundin ang berdeng ilaw at umiwas na lamang sa enforcer.' },
      { id: 'B', en: 'Obey the traffic enforcer and come to a complete stop; lawful officer signals supersede traffic lights and signs.', tl: 'Sundin ang traffic enforcer at huminto nang tuluyan; mas mataas ang utos ng enforcer kaysa sa ilaw trapiko.' },
      { id: 'C', en: 'Honk repeatedly to point at the green traffic light.', tl: 'Bumusina nang paulit-ulit at ituro ang berdeng ilaw.' },
      { id: 'D', en: 'Proceed slowly if the car in front of you ignored the enforcer.', tl: 'Sumunod nang mabagal kung hindi huminto ang sasakyan sa harap mo.' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Traffic control follows a strict legal hierarchy: 1) Authorized Traffic Officer/Enforcer, 2) Traffic Signal Lights, 3) Traffic Signs, 4) Pavement Markings. Always obey the enforcer.',
      tl: 'May malinaw na antas ng pagsunod sa trapiko: 1) Traffic Enforcer, 2) Traffic Light, 3) Road Signs, 4) Guhit sa Kalsada. Laging sundin ang enforcer.',
    },
  },
];
