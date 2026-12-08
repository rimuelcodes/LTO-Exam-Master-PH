import type { Question } from '../types';

/**
 * Part 3: Additional High-Yield LTMS Questions (10 items -> 70 Unique Questions Total)
 * Ensures even full 60-item Professional DL and 40-item Non-Pro exams have zero duplicates.
 */
export const LTO_QUESTIONS_PART_3: Question[] = [
  {
    id: 'ext-01',
    categories: ['non-prof', 'prof', 'tdc', 'cde'],
    domain: 'right-of-way',
    lawCitation: 'RA 4136 Sec. 40 — Signaling Before Turning or Changing Lanes',
    ruleOfThumb: {
      en: 'Signal at least 30 meters (or 3–5 seconds) BEFORE turning or changing lanes.',
      tl: 'Mag-signal nang hindi bababa sa 30 metro (o 3–5 segundo) BAGO lumiko o lumipat ng linya.',
    },
    prompt: {
      en: 'At what distance before making a turn or changing lanes should you activate your vehicle’s turn signal?',
      tl: 'Gaano kalayo bago lumiko o lumipat ng linya dapat buksan ang turn signal ng iyong sasakyan?',
    },
    options: [
      { id: 'A', en: 'Exactly as you start turning the steering wheel.', tl: 'Sa mismong sandaling pinipihit na ang manibela.' },
      { id: 'B', en: 'At least 30 meters (roughly 3 to 5 seconds) before initiating the turn or lane change.', tl: 'Hindi bababa sa 30 metro (humigit-kumulang 3 hanggang 5 segundo) bago lumiko o lumipat ng linya.' },
      { id: 'C', en: 'Only if you see a traffic enforcer nearby.', tl: 'Kung may nakikita lamang na traffic enforcer sa malapit.' },
      { id: 'D', en: '2 meters before the corner.', tl: '2 metro bago ang kanto.' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Early signaling (at least 30 meters prior) warns drivers behind and beside you so they can adjust their speed safely.',
      tl: 'Ang maagang pag-signal (hindi bababa sa 30 metro bago lumiko) ay nagbibigay ng sapat na babala sa mga sasakyang nasa likod at tabi mo.',
    },
  },
  {
    id: 'ext-02',
    categories: ['non-prof', 'prof', 'tdc', 'cde'],
    domain: 'right-of-way',
    lawCitation: 'RA 4136 — Narrow Mountain Road Right of Way',
    ruleOfThumb: {
      en: 'Narrow Steep Mountain Road: The vehicle going DOWNHILL must yield to the vehicle climbing UPHILL.',
      tl: 'Makipot na Matarik na Kalsada: Ang PABABA ang dapat magbigay-daan sa sasakyang PAAKYAT.',
    },
    prompt: {
      en: 'When two vehicles meet on a steep, narrow mountain road too narrow for both to pass simultaneously, which vehicle has the right of way?',
      tl: 'Kapag nagkasalubong ang dalawang sasakyan sa makipot at matarik na kalsada sa bundok, sino ang may karapatan sa daan?',
    },
    options: [
      { id: 'A', en: 'The vehicle traveling downhill, because gravity makes it faster.', tl: 'Ang sasakyang pababa dahil mas mabilis ito.' },
      { id: 'B', en: 'The vehicle climbing uphill, because it is harder to stop and restart on a steep incline.', tl: 'Ang sasakyang paakyat, dahil mas mahirap huminto at muling umarangkada sa matarik na ahon.' },
      { id: 'C', en: 'Whichever vehicle sounds its horn first.', tl: 'Kung sinong unang bumusina.' },
      { id: 'D', en: 'The vehicle closest to the cliff edge must reverse blindly.', tl: 'Ang sasakyang malapit sa bangin ang dapat umatras.' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'The vehicle climbing uphill always has the right-of-way on narrow mountain grades because restarting uphill risks stalling or rolling back.',
      tl: 'Ang sasakyang umaakyat ang laging may karapatan sa makikipot na ahunan dahil mas mahirap ang muling pag-arangkada nito.',
    },
  },
  {
    id: 'ext-03',
    categories: ['non-prof', 'prof', 'tdc'],
    domain: 'vehicle-safety',
    lawCitation: 'RA 4136 Sec. 34(c) — Nighttime Headlight Dimming',
    ruleOfThumb: {
      en: 'Dim high beams to LOW beams within ~150m of oncoming traffic or ~60m behind another vehicle.',
      tl: 'Ibaba sa LOW beam ang headlight kapag nasa ~150m ng kasalubong o ~60m sa likod ng ibang sasakyan.',
    },
    prompt: {
      en: 'When driving at night with your high-beam headlights on and an oncoming vehicle approaches, what should you do?',
      tl: 'Kapag nagmamaneho sa gabi nang naka-high beam ang headlight at may kasalubong na sasakyan, ano ang dapat mong gawin?',
    },
    options: [
      { id: 'A', en: 'Keep high beams on so you can see the road shoulder clearly.', tl: 'Panatilihing naka-high beam upang makita ang gilid ng kalsada.' },
      { id: 'B', en: 'Switch promptly to low-beam headlights to avoid blinding the oncoming driver.', tl: 'Ibaba agad sa low-beam upang hindi masilaw ang kasalubong na drayber.' },
      { id: 'C', en: 'Turn off your headlights completely until the car passes.', tl: 'Patayin nang tuluyan ang headlight hanggang makalagpas.' },
      { id: 'D', en: 'Flash your high beams repeatedly.', tl: 'Mag-flash ng high beam nang paulit-ulit.' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Blinding an oncoming driver with high beams creates severe head-on collision risk. Always switch to low beams within 150 meters of oncoming traffic.',
      tl: 'Ang pagsilaw sa kasalubong gamit ang high beam ay maaaring magdulot ng banggaan. Ibaba agad sa low beam.',
    },
  },
  {
    id: 'ext-04',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'RA 4136 Sec. 55 — Duty of Driver in Case of Accident',
    ruleOfThumb: {
      en: 'In an accident: STOP immediately, aid the injured, show license/OR-CR, NEVER flee ("Hit-and-Run").',
      tl: 'Kapag nasangkot sa aksidente: HUMINTO agad, tulungan ang nasugatan, ipakita ang lisensya/OR-CR, at HUWAG tumakas.',
    },
    prompt: {
      en: 'Under RA 4136 Section 55, what is the immediate legal duty of a driver involved in a traffic crash resulting in injury or property damage?',
      tl: 'Sa ilalim ng RA 4136 Section 55, ano ang agarang legal na tungkulin ng drayber na nasangkot sa aksidente?',
    },
    options: [
      { id: 'A', en: 'Leave immediately if you believe the other driver was at fault.', tl: 'Umalis agad kung sa tingin mo ay kasalanan ng kabilang drayber.' },
      { id: 'B', en: 'Stop immediately, render assistance to anyone injured, show your license and vehicle details, and report to the nearest police station.', tl: 'Huminto agad, tulungan ang nasugatan, ipakita ang lisensya at detalye ng sasakyan, at mag-ulat sa pinakamalapit na pulisya.' },
      { id: 'C', en: 'Move your car away to another barangay before calling anyone.', tl: 'Ilipat ang sasakyan sa ibang barangay bago tumawag ng tulong.' },
      { id: 'D', en: 'Refuse to show your driver’s license until your lawyer arrives.', tl: 'Tumangging ipakita ang lisensya hanggang dumating ang abogado.' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'RA 4136 Sec. 55 forbids fleeing an accident scene except when in imminent danger of serious bodily harm (must report immediately to police), summoning medical help, or rushing the injured to a hospital.',
      tl: 'Ipinagbabawal ng RA 4136 Sec. 55 ang pagtakas sa aksidente maliban kung nasa matinding panganib ang buhay ng drayber, tatawag ng doktor, o magdadala ng nasugatan sa ospital.',
    },
  },
  {
    id: 'ext-05',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'JAO 2014-01 — Reckless Driving Progressive Penalties',
    ruleOfThumb: {
      en: 'Reckless Driving (JAO 2014-01): 1st = ₱2,000; 2nd = ₱3,000 + 3 mos; 3rd = ₱10,000 + 6 mos; 4th = Revocation.',
      tl: 'Reckless Driving (JAO 2014-01): 1st = ₱2,000; 2nd = ₱3,000 + 3 buwan; 3rd = ₱10,000 + 6 buwan; 4th = Kanselasyon.',
    },
    prompt: {
      en: 'Under JAO 2014-01, what happens on a driver’s THIRD offense of Reckless Driving?',
      tl: 'Sa ilalim ng JAO 2014-01, ano ang parusa sa IKATLONG paglabag ng Reckless Driving?',
    },
    options: [
      { id: 'A', en: 'A ₱500 fine only.', tl: '₱500 na multa lamang.' },
      { id: 'B', en: 'A ₱10,000 fine and 6-month suspension of the Driver’s License (with revocation on subsequent offense).', tl: 'Multang ₱10,000 at 6 na buwang suspensyon ng lisensya (at kanselasyon sa susunod na paglabag).' },
      { id: 'C', en: 'Community service for 1 hour.', tl: '1 oras na community service.' },
      { id: 'D', en: 'A written warning mailed to the vehicle owner.', tl: 'Nakasulat na babala lamang.' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Under JAO 2014-01: 1st offense = ₱2,000; 2nd = ₱3,000 + 3-month suspension; 3rd = ₱10,000 + 6-month suspension; 4th = ₱10,000 + license revocation.',
      tl: 'Sa ilalim ng JAO 2014-01: Unang paglabag = ₱2,000; Ikalawa = ₱3,000 + 3 buwang suspensyon; Ikatlo = ₱10,000 + 6 buwang suspensyon; Ikaapat = kanselasyon ng lisensya.',
    },
  },
  {
    id: 'ext-06',
    categories: ['non-prof', 'prof', 'tdc'],
    domain: 'vehicle-safety',
    lawCitation: 'Filipino Driver’s Manual — Brake Failure Emergency',
    ruleOfThumb: {
      en: 'Brake Failure: Pump pedal, downshift to lower gear, apply parking brake GRADUALLY, NEVER lock ignition.',
      tl: 'Pagpalya ng Preno: Bombahin ang preno, mag-low gear, dahan-dahang hilahin ang handbrake, HUWAG patayin sa LOCK ang susi.',
    },
    prompt: {
      en: 'If your primary foot brake pedal suddenly sinks to the floor and fails to slow the car, what sequence of actions should you take?',
      tl: 'Kung biglang lumubog ang iyong foot brake at ayaw kumagat habang umaandar, anong sunod-sunod na hakbang ang dapat gawin?',
    },
    options: [
      { id: 'A', en: 'Turn off the ignition key to LOCK immediately.', tl: 'Patayin agad sa LOCK ang susi ng makina.' },
      { id: 'B', en: 'Pump the brake pedal, downshift to lower gears for engine braking, apply the handbrake gradually, and steer safely to the shoulder.', tl: 'Bombahin ang preno, mag-downshift sa mababang kambyo, dahan-dahang hilahin ang handbrake, at gumilid sa ligtas na bahagi.' },
      { id: 'C', en: 'Shift straight into Reverse while moving at 60 km/h.', tl: 'Magkambyo agad sa Reverse habang tumatakbo ng 60 km/h.' },
      { id: 'D', en: 'Jump out of the moving vehicle immediately.', tl: 'Tumalon agad palabas ng umaandar na sasakyan.' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Never turn the ignition to LOCK while moving because it locks the steering wheel. Pumping can restore hydraulic pressure; downshifting uses engine braking; gradual handbrake application brings the vehicle to a safe stop.',
      tl: 'Huwag patayin sa LOCK ang susi habang umaandar dahil magla-lock ang manibela. Bombahin ang preno, mag-low gear, at dahan-dahang gamitin ang handbrake.',
    },
  },
  {
    id: 'ext-07',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'RA 4136 Sec. 46(a) — Prohibited Parking near Intersections',
    ruleOfThumb: {
      en: 'No parking within 6 meters of the intersection of curb lines (4m for fire hydrants/driveways).',
      tl: 'Bawal pumarada sa loob ng 6 na metro mula sa kanto ng interseksyon (4m sa fire hydrant/driveway).',
    },
    prompt: {
      en: 'According to RA 4136 Section 46, how far from the intersection of curb lines must you park to avoid obstructing turning sightlines?',
      tl: 'Ayon sa RA 4136 Section 46, gaano kalayo mula sa kanto ng interseksyon dapat pumarada?',
    },
    options: [
      { id: 'A', en: 'At least 2 meters.', tl: 'Hindi bababa sa 2 metro.' },
      { id: 'B', en: 'At least 6 meters.', tl: 'Hindi bababa sa 6 na metro.' },
      { id: 'C', en: 'At least 1 meter.', tl: 'Hindi bababa sa 1 metro.' },
      { id: 'D', en: 'Right on the corner if the sidewalk is wide.', tl: 'Sa mismong kanto kung malapad ang bangketa.' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'RA 4136 Sec. 46 prohibits parking within 6 meters of an intersection of curb lines, on a crosswalk, and within 4 meters of a fire hydrant or driveway entrance.',
      tl: 'Ipinagbabawal ng RA 4136 Sec. 46 ang pagparada sa loob ng 6 na metro mula sa kanto ng interseksyon at 4 na metro mula sa fire hydrant o driveway.',
    },
  },
  {
    id: 'ext-08',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'vehicle-safety',
    lawCitation: 'LTO Motor Vehicle Maintenance — Minimum Tire Tread Depth',
    ruleOfThumb: {
      en: 'Minimum legal tire tread depth is 1.6 mm — bald tires cause hydroplaning and fail MVIS.',
      tl: 'Ang pinakamababang legal na lalim ng ukit ng gulong ay 1.6 mm.',
    },
    prompt: {
      en: 'What is the minimum safe and legal tire tread depth before a tire must be replaced to avoid blowouts and hydroplaning?',
      tl: 'Ano ang pinakamababang ligtas at legal na lalim ng ukit (tread depth) ng gulong bago ito palitan?',
    },
    options: [
      { id: 'A', en: '0.2 mm (completely smooth rubber)', tl: '0.2 mm (halos makinis na goma)' },
      { id: 'B', en: '1.6 mm (down to the built-in tread wear indicator bars)', tl: '1.6 mm (pantay na sa tread wear indicator bars)' },
      { id: 'C', en: 'Only when the internal steel wire belt becomes visible.', tl: 'Kapag nakikita na lamang ang alambre.' },
      { id: 'D', en: 'Tread depth does not matter for rear tires.', tl: 'Hindi mahalaga ang lalim ng ukit sa likurang gulong.' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'At 1.6 mm tread depth, tires can no longer channel water efficiently, drastically increasing wet stopping distance and blowout risk.',
      tl: 'Kapag umabot sa 1.6 mm ang ukit ng gulong, hindi na nito mailalabas nang maayos ang tubig-ulan kaya lubhang madulas at madaling pumutok.',
    },
  },
  {
    id: 'ext-09',
    categories: ['prof', 'non-prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'RA 4136 Sec. 44 — Buses & HAZMAT Trucks at Railway Crossings',
    ruleOfThumb: {
      en: 'Public buses & flammable tankers must ALWAYS come to a FULL STOP before crossing ANY railway track!',
      tl: 'Ang mga pampasaherong bus at fuel truck ay DAPAT LAGING HUMINTO bago tumawid sa ANUMANG riles ng tren!',
    },
    prompt: {
      en: 'Which vehicles are legally required to come to a FULL STOP (5 to 15 meters before the nearest rail) at ALL railway crossings, even when no train is visible?',
      tl: 'Aling mga sasakyan ang kailangang HUMINTO NANG TULUYAN (5 hanggang 15 metro bago ang riles) sa LAHAT ng tawiran ng tren kahit walang nakikitang tren?',
    },
    options: [
      { id: 'A', en: 'Private motorcycles and bicycles only.', tl: 'Mga pribadong motorsiklo at bisikleta lamang.' },
      { id: 'B', en: 'Public utility buses carrying passengers, school buses, and vehicles hauling explosive or flammable hazardous cargo.', tl: 'Mga pampasaherong bus, school bus, at mga sasakyang may dalang pampasabog o flammable hazardous cargo.' },
      { id: 'C', en: 'Empty pickup trucks only.', tl: 'Mga bakanteng pickup truck lamang.' },
      { id: 'D', en: 'No vehicle needs to stop if the crossing gate is raised.', tl: 'Walang sasakyang kailangang huminto kung nakataas ang harang.' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Because collisions involving buses or fuel tankers cause mass casualties, commercial safety regulations require a full stop, checking both directions, and crossing in a single low gear.',
      tl: 'Dahil napakalubha ng pinsala kung mabangga ng tren ang bus o fuel tanker, sapilitang kailangang huminto nang ganap, makinig at tumingin sa magkabilang panig bago tumawid.',
    },
  },
  {
    id: 'ext-10',
    categories: ['prof', 'non-prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'RA 8749 — Philippine Clean Air Act & MVIS Emission Test',
    ruleOfThumb: {
      en: 'Passing an accredited Smoke Emission / PMVIC inspection is mandatory before annual LTO vehicle registration renewal.',
      tl: 'Sapilitang kailangang pumasa sa Smoke Emission / PMVIC inspection bago mai-renew ang taunang rehistro ng sasakyan.',
    },
    prompt: {
      en: 'Under RA 8749 (Philippine Clean Air Act of 1999), what inspection is required prior to renewing a motor vehicle’s LTO registration?',
      tl: 'Sa ilalim ng RA 8749 (Philippine Clean Air Act of 1999), anong pagsusuri ang sapilitang kailangan bago mai-renew ang rehistro ng sasakyan sa LTO?',
    },
    options: [
      { id: 'A', en: 'Passing an accredited Smoke Emission Test / PMVIC roadworthiness compliance check.', tl: 'Pagpasa sa accredited Smoke Emission Test o PMVIC roadworthiness compliance check.' },
      { id: 'B', en: 'Installing a louder aftermarket open-pipe muffler.', tl: 'Pagkakabit ng mas malakas na open-pipe muffler.' },
      { id: 'C', en: 'Applying dark tint on the front windshield.', tl: 'Paglalagay ng madilim na tint sa harapang salamin.' },
      { id: 'D', en: 'Replacing the car battery every 6 months.', tl: 'Pagpapalit ng baterya tuwing 6 na buwan.' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'RA 8749 mandates passing emission testing before registration renewal to curb air pollution. Roadside smoke-belching carries fines and potential suspension of vehicle registration.',
      tl: 'Iniuutos ng RA 8749 ang emission test o PMVIC inspection bago mai-renew ang rehistro ng sasakyan upang mabawasan ang polusyon sa hangin.',
    },
  },
];
