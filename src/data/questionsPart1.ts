import type { Question } from '../types';

/**
 * Part 1: TDC (Student Permit), Non-Professional DL, and Professional DL Questions (30 items)
 */
export const LTO_QUESTIONS_PART_1: Question[] = [
  // =========================================================================
  // 1. TDC (STUDENT PERMIT) & ROAD SAFETY FUNDAMENTALS (10 items)
  // =========================================================================
  {
    id: 'tdc-01',
    categories: ['tdc', 'non-prof', 'prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'R1-1',
    lawCitation: 'RA 4136 Art. III / JAO 2014-01',
    ruleOfThumb: {
      en: 'Red circle with horizontal white bar = Do Not Enter (No Entry).',
      tl: 'Pulang bilog na may puting guhit = Bawal Pumasok (No Entry).',
    },
    visualId: 'no-entry',
    visualCaption: {
      en: 'Official DPWH / LTO Regulatory Sign R1-1',
      tl: 'Opisyal na Babalang Trapiko ng DPWH / LTO R1-1',
    },
    prompt: {
      en: 'What does this circular regulatory traffic sign indicate to all approaching motor vehicle operators?',
      tl: 'Ano ang ipinahihiwatig ng pabilog na babalang trapiko na ito sa lahat ng papalapit na tsuper?',
    },
    options: [
      { id: 'A', en: 'Yield to vehicles from the right', tl: 'Magbigay-daan sa galing sa kanan' },
      { id: 'B', en: 'No Entry for all vehicles', tl: 'Bawal pumasok ang lahat ng sasakyan' },
      { id: 'C', en: 'Stop only for pedestrians', tl: 'Huminto lamang para sa pedestrian' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Sign R1-1 (No Entry) strictly prohibits all motor vehicles from entering a roadway or one-way exit. Disregarding traffic signs is a major moving violation under JAO 2014-01 carrying fines and demerit points.',
      tl: 'Ang senyas na R1-1 (No Entry) ay mahigpit na nagbabawal sa lahat ng sasakyan na pumasok sa kalsada o labasan ng one-way street. Ang pagsuway dito ay paglabag sa ilalim ng JAO 2014-01 na may multa at demerit points.',
    },
  },
  {
    id: 'tdc-02',
    categories: ['tdc', 'non-prof', 'prof'],
    domain: 'laws-fines',
    lawCitation: 'RA 4136 Sec. 30 / LTO MC 2019-2176',
    ruleOfThumb: {
      en: 'Student Permit holders must ALWAYS be accompanied by a licensed driver.',
      tl: 'Ang may Student Permit ay DAPAT laging may kasamang lisensyadong drayber.',
    },
    prompt: {
      en: 'Under LTO regulations, when is a Student-Driver’s Permit (SP) holder legally allowed to drive a motor vehicle on a public highway?',
      tl: 'Sa ilalim ng mga patakaran ng LTO, kailan legal na pinapayagang magmaneho sa pampublikong kalsada ang may hawak ng Student-Driver’s Permit (SP)?',
    },
    options: [
      { id: 'A', en: 'Anytime during daylight hours', tl: 'Kahit anong oras sa araw' },
      { id: 'B', en: 'Only with a duly licensed driver', tl: 'Kapag may kasamang lisensyadong drayber' },
      { id: 'C', en: 'Alone on barangay streets', tl: 'Mag-isa sa kalsada ng barangay' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'A Student-Driver’s Permit is valid for 1 year and strictly requires the holder to be accompanied by a licensed Non-Professional or Professional driver with the matching DL code whenever operating a vehicle on public roads.',
      tl: 'Ang Student-Driver’s Permit ay may bisa ng 1 taon at mahigpit na nag-aatas na may kasamang lisensyadong Non-Professional o Professional driver (na may kaparehong DL code) sa tuwing magmamaneho sa pampublikong kalsada.',
    },
  },
  {
    id: 'tdc-03',
    categories: ['tdc', 'non-prof', 'prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'R1-1A',
    lawCitation: 'RA 4136 Sec. 42 / DPWH Highway Safety Manual',
    ruleOfThumb: {
      en: 'Red Octagon = Full STOP, check all directions, proceed only when clear.',
      tl: 'Pulang Oktagono = Ganap na HINTO, tumingin sa lahat ng direksyon bago umandar.',
    },
    visualId: 'stop',
    visualCaption: {
      en: 'Octagonal Priority Regulatory Sign (R1-1A)',
      tl: 'Oktagonal na Priority Regulatory Sign (R1-1A)',
    },
    prompt: {
      en: 'When approaching this octagonal red sign at an intersection, what is the legally required action?',
      tl: 'Kapag papalapit sa oktagonal na pulang senyas na ito sa interseksyon, ano ang legal na dapat gawin?',
    },
    options: [
      { id: 'A', en: 'Slow down to 10 km/h and go', tl: 'Magpabagal sa 10 km/h at dumiretso' },
      { id: 'B', en: 'Come to a full stop and yield', tl: 'Ganap na huminto at magbigay-daan' },
      { id: 'C', en: 'Honk twice and pass slowly', tl: 'Bumusina nang dalawa at dumaan' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'The octagonal STOP sign is uniquely shaped so drivers can recognize it even from behind or in poor visibility. It mandates a full, complete halt before the painted stop line or pedestrian crosswalk.',
      tl: 'Ang hugis-oktagono ng STOP sign ay natatangi upang makilala agad kahit malayo o madilim. Ipinag-uutos nito ang kumpletong paghinto bago ang stop line o pedestrian lane.',
    },
  },
  {
    id: 'tdc-04',
    categories: ['tdc', 'non-prof', 'prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'R1-2',
    lawCitation: 'RA 4136 Sec. 42(c)',
    ruleOfThumb: {
      en: 'Inverted Red-Bordered Triangle = Give Way / Yield to priority traffic.',
      tl: 'Baliktad na Tatsulok na may Pulang Gilid = Magbigay-Daan (Give Way / Yield).',
    },
    visualId: 'give-way',
    visualCaption: {
      en: 'Inverted Triangle Priority Sign (R1-2)',
      tl: 'Baliktad na Tatsulok na Priority Sign (R1-2)',
    },
    prompt: {
      en: 'What does an inverted triangular sign with a red border and white background instruct you to do?',
      tl: 'Ano ang iniuutos ng baliktad na tatsulok na senyas na may pulang gilid at puting gitna?',
    },
    options: [
      { id: 'A', en: 'Maintain speed; you have priority', tl: 'Panatilihin ang bilis; ikaw ang mauuna' },
      { id: 'B', en: 'Slow down and yield right-of-way', tl: 'Magpabagal at magbigay-daan' },
      { id: 'C', en: 'Falling rocks ahead; stay right', tl: 'May nahuhulog na bato sa unahan' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Sign R1-2 (Give Way / Yield) is the only inverted triangle traffic sign. Drivers must slow down and yield to traffic on the priority roadway or inside a roundabout, stopping if needed.',
      tl: 'Ang R1-2 (Give Way / Yield) ang tanging baliktad na tatsulok na senyas trapiko. Dapat magpabagal ang tsuper at magbigay-daan sa mga sasakyan sa pangunahing kalsada o nasa loob ng rotonda.',
    },
  },
  {
    id: 'tdc-05',
    categories: ['tdc', 'non-prof', 'prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'W6-1',
    lawCitation: 'RA 4136 Sec. 42(c) — Pedestrian Right of Way',
    ruleOfThumb: {
      en: 'Pedestrians inside a marked crosswalk always have the right of way.',
      tl: 'Ang mga pedestrian sa loob ng tawiran ay laging may karapatan sa daan.',
    },
    visualId: 'pedestrian-crossing',
    visualCaption: {
      en: 'Warning Sign: Pedestrian Crossing Ahead (W6-1)',
      tl: 'Babalang Senyas: Tawiran ng Tao sa Unahan (W6-1)',
    },
    prompt: {
      en: 'When you see this warning sign ahead and spot pedestrians stepping onto the zebra crosswalk, what must you do?',
      tl: 'Kapag nakita mo ang babalang ito sa unahan at may mga taong tumatawid sa pedestrian lane, ano ang dapat mong gawin?',
    },
    options: [
      { id: 'A', en: 'Flash headlights and speed past', tl: 'Mag-flash ng ilaw at bilisan' },
      { id: 'B', en: 'Slow down and stop behind crosswalk', tl: 'Magpabagal at huminto sa tawiran' },
      { id: 'C', en: 'Overtake stopped vehicles ahead', tl: 'Mag-overtake sa nakahintong sasakyan' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Under RA 4136 Sec. 42(c), drivers must yield the right-of-way to pedestrians crossing within any marked crosswalk. Never overtake a vehicle stopped at a pedestrian lane.',
      tl: 'Sa ilalim ng RA 4136 Sec. 42(c), dapat magbigay-daan ang mga drayber sa mga tumatawid sa pedestrian lane. Huwag kailanman mag-overtake sa sasakyang nakahinto sa tawiran.',
    },
  },
  {
    id: 'tdc-06',
    categories: ['tdc', 'non-prof', 'prof'],
    domain: 'right-of-way',
    lawCitation: 'Filipino Driver’s Manual — Defensive Driving',
    ruleOfThumb: {
      en: 'Use the 2-to-3 second following distance rule in dry weather (4+ seconds in rain).',
      tl: 'Gamitin ang 2-hanggang-3 segundong agwat sa tuyong kalsada (4+ segundo kapag maulan).',
    },
    prompt: {
      en: 'What is the recommended minimum safe following distance behind another passenger vehicle under normal dry road conditions?',
      tl: 'Ano ang inirerekomendang pinakamababang ligtas na distansya sa sinusundang sasakyan sa normal at tuyong kondisyon ng kalsada?',
    },
    options: [
      { id: 'A', en: 'Half a car length', tl: 'Kalahating haba ng sasakyan' },
      { id: 'B', en: '2 to 3-second time gap', tl: '2 hanggang 3 segundong agwat' },
      { id: 'C', en: 'One meter behind the bumper', tl: 'Isang metro sa likod ng bumper' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'The Filipino Driver’s Manual recommends the 2-to-3 second rule: note when the vehicle ahead passes a fixed object, then count 2 to 3 seconds before your front bumper reaches it. Double this distance in rain or night driving.',
      tl: 'Inirerekomenda ng Filipino Driver’s Manual ang 2-to-3 second rule: tandaan kapag lumagpas ang nauunang sasakyan sa isang poste, at magbilang ng 2 hanggang 3 segundo bago ka makarating doon. Doblehin ito kapag umuulan o madilim.',
    },
  },
  {
    id: 'tdc-07',
    categories: ['tdc', 'non-prof', 'prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'W5-5',
    lawCitation: 'DPWH Highway Safety Design Standards',
    ruleOfThumb: {
      en: 'Yellow/Red Warning Triangle = Hazard ahead; reduce speed smoothly.',
      tl: 'Dilaw/Pulang Tatsulok na Babala = Panganib sa unahan; dahan-dahang magpabagal.',
    },
    visualId: 'slippery-road',
    visualCaption: {
      en: 'Warning Sign: Slippery When Wet (W5-5)',
      tl: 'Babalang Senyas: Madulas ang Kalsada (W5-5)',
    },
    prompt: {
      en: 'What precaution should a defensive driver take upon seeing this warning sign during heavy rain?',
      tl: 'Anong pag-iingat ang dapat gawin ng isang defensive driver kapag nakita ang babalang ito habang malakas ang ulan?',
    },
    options: [
      { id: 'A', en: 'Brake hard repeatedly', tl: 'Pumreno nang malakas at paulit-ulit' },
      { id: 'B', en: 'Slow down smoothly; avoid hard braking', tl: 'Unti-unting magpabagal; iwasang biglang pumreno' },
      { id: 'C', en: 'Use hazard lights at 80 km/h', tl: 'Mag-hazard lights sa 80 km/h' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Sign W5-5 warns of a slippery pavement surface prone to hydroplaning. Smooth deceleration, gentle steering, increased following distance, and avoiding sudden braking maintain tire traction.',
      tl: 'Ang senyas na W5-5 ay nagbababala ng madulas na kalsada kung saan maaaring mag-hydroplane ang gulong. Ang unti-unting pagpapabagal at pag-iwas sa biglaang preno ang nagpapanatili ng kapit ng gulong.',
    },
  },
  {
    id: 'tdc-08',
    categories: ['tdc', 'non-prof', 'prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'G4-1',
    lawCitation: 'RA 4136 Sec. 34(b) — Use of Horn near Hospitals',
    ruleOfThumb: {
      en: 'Blue Square with H = Hospital zone; avoid unnecessary honking.',
      tl: 'Asul na Parisukat na may H = Ospital; iwasan ang hindi kailangang pagbusina.',
    },
    visualId: 'hospital',
    visualCaption: {
      en: 'Informative / Service Sign: Hospital (G4-1)',
      tl: 'Impormatibong Senyas: Ospital (G4-1)',
    },
    prompt: {
      en: 'When driving past an area marked with this blue informative sign, what courtesy rule applies?',
      tl: 'Kapag dumaraan sa lugar na may ganitong asul na impormatibong senyas, anong alituntunin ng paggalang sa daan ang umiiral?',
    },
    options: [
      { id: 'A', en: 'Free curbside parking for 2 hours', tl: 'Libreng parada nang 2 oras' },
      { id: 'B', en: 'Hospital zone; avoid blowing horn', tl: 'Hospital zone; iwasan ang pagbusina' },
      { id: 'C', en: 'Helipad ahead; turn off headlights', tl: 'May helipad; patayin ang headlight' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Blue square signs provide motorist service information. The white "H" marks a Hospital Zone where unnecessary use of horns is discouraged and drivers must yield immediately to ambulances.',
      tl: 'Ang mga asul na parisukat na senyas ay nagbibigay ng impormasyon sa serbisyo. Ang puting "H" ay nagsasaad ng Hospital Zone kung saan dapat iwasan ang pagbusina at laging magbigay-daan sa mga ambulansya.',
    },
  },
  {
    id: 'tdc-09',
    categories: ['tdc', 'non-prof', 'prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'W6-2',
    lawCitation: 'RA 4136 Sec. 35 — School Zone Speed Limit',
    ruleOfThumb: {
      en: 'School Zone = Slow down to 20 km/h and watch closely for children.',
      tl: 'School Zone = Magpabagal hanggang 20 km/h at maging alerto sa mga batang tumatawid.',
    },
    visualId: 'school-zone',
    visualCaption: {
      en: 'Pentagon Warning Sign: School Zone Ahead (W6-2)',
      tl: 'Pentagon na Babala: School Zone sa Unahan (W6-2)',
    },
    prompt: {
      en: 'What is the maximum speed limit mandated by RA 4136 when passing through crowded streets and school zones?',
      tl: 'Ano ang pinakamataas na takdang bilis na itinakda ng RA 4136 kapag dumaraan sa mataong kalye at school zones?',
    },
    options: [
      { id: 'A', en: '20 km/h', tl: '20 km/h' },
      { id: 'B', en: '40 km/h', tl: '40 km/h' },
      { id: 'C', en: '60 km/h', tl: '60 km/h' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'Under RA 4136 Section 35(b), the maximum allowable speed on crowded streets, approaching intersections at blind corners, and passing school zones is 20 km/h for all motor vehicles.',
      tl: 'Sa ilalim ng RA 4136 Section 35(b), ang pinakamataas na bilis sa mataong kalsada, mga blind corner na interseksyon, at school zones ay 20 km/h para sa lahat ng uri ng sasakyan.',
    },
  },
  {
    id: 'tdc-10',
    categories: ['tdc', 'non-prof', 'prof'],
    domain: 'vehicle-safety',
    lawCitation: 'Filipino Driver’s Manual — BLOWBAGETS Pre-Drive Check',
    ruleOfThumb: {
      en: 'BLOWBAGETS: Battery, Lights, Oil, Water, Brakes, Air, Gas, Engine, Tire, Self.',
      tl: 'BLOWBAGETS: Battery, Lights, Oil, Water, Brakes, Air, Gas, Engine, Tire, Self.',
    },
    prompt: {
      en: 'In the LTO-recommended "BLOWBAGETS" pre-driving safety inspection checklist, what does the final letter "S" stand for?',
      tl: 'Sa inirerekomenda ng LTO na "BLOWBAGETS" pre-driving safety checklist, ano ang ibig sabihin ng huling letrang "S"?',
    },
    options: [
      { id: 'A', en: 'Speedometer calibration', tl: 'Kalibrasyon ng speedometer' },
      { id: 'B', en: 'Self (driver fitness to drive)', tl: 'Self (kahandaan ng drayber)' },
      { id: 'C', en: 'Spare windshield wipers', tl: 'Reserbang wiper ng salamin' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'BLOWBAGETS stands for Battery, Lights, Oil, Water, Brakes, Air, Gas, Engine, Tire, and Self. Checking "Self" ensures the driver is well-rested, sober, calm, and carrying their valid license and OR/CR.',
      tl: 'Ang BLOWBAGETS ay nangangahulugang Battery, Lights, Oil, Water, Brakes, Air, Gas, Engine, Tire, at Self. Tinitiyak ng "Self" na may sapat na pahinga, walang alak, kalmado, at dala ang lisensya at OR/CR.',
    },
  },

  // =========================================================================
  // 2. NON-PROFESSIONAL DL CORE (10 items)
  // =========================================================================
  {
    id: 'np-01',
    categories: ['non-prof', 'tdc', 'prof', 'cde'],
    domain: 'right-of-way',
    lawCitation: 'RA 4136 Chapter IV, Art. III, Sec. 42(a)',
    ruleOfThumb: {
      en: 'Uncontrolled 4-Way Intersection: Yield to the vehicle on your RIGHT.',
      tl: 'Interseksyong walang traffic light/sign: Magbigay-daan sa sasakyang nasa KANAN.',
    },
    visualId: 'intersection-4way',
    visualCaption: {
      en: 'Uncontrolled 4-Way Intersection — Same-Time Arrival',
      tl: 'Interseksyong Walang Traffic Light — Sabay na Pagdating',
    },
    prompt: {
      en: 'When two vehicles (A and B) arrive at an uncontrolled four-way intersection at approximately the same time, which driver has the legal right of way?',
      tl: 'Kapag ang dalawang sasakyan (A at B) ay halos sabay na dumating sa interseksyong walang traffic light o sign, sino ang may legal na karapatan sa daan?',
    },
    options: [
      { id: 'A', en: 'Vehicle A (on the left)', tl: 'Sasakyan A (nasa kaliwa)' },
      { id: 'B', en: 'Whoever blows the horn first', tl: 'Ang unang bumusina' },
      { id: 'C', en: 'Vehicle B (on the right)', tl: 'Sasakyan B (nasa kanan)' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Under RA 4136 Section 42(a), when two vehicles approach or enter an intersection at approximately the same time, the driver of the vehicle on the left shall yield the right of way to the vehicle on the right.',
      tl: 'Sa ilalim ng RA 4136 Section 42(a), kapag dalawang sasakyan ang halos sabay na pumasok sa interseksyon, ang nasa kaliwa ay dapat magbigay-daan sa sasakyang nasa kanyang kanan.',
    },
  },
  {
    id: 'np-02',
    categories: ['non-prof', 'tdc', 'prof', 'cde'],
    domain: 'right-of-way',
    lawCitation: 'RA 4136 Sec. 42 / LTMS Right-of-Way Rules',
    ruleOfThumb: {
      en: 'Vehicles ALREADY INSIDE the Rotonda always have the right of way.',
      tl: 'Ang mga sasakyang NASA LOOB NA ng Rotonda ang laging may karapatan sa daan.',
    },
    visualId: 'intersection-rotonda',
    visualCaption: {
      en: 'Rotonda (Roundabout) Priority Scenario',
      tl: 'Sitwasyon ng Karapatan sa Daan sa Rotonda',
    },
    prompt: {
      en: 'In the diagram above showing a Philippine rotonda (roundabout), which vehicle has the right of way?',
      tl: 'Sa diagram sa itaas na nagpapakita ng rotonda sa Pilipinas, aling sasakyan ang may karapatan sa daan?',
    },
    options: [
      { id: 'A', en: 'Vehicle B entering the rotonda', tl: 'Sasakyan B na papasok pa lamang' },
      { id: 'B', en: 'Vehicle A already inside the rotonda', tl: 'Sasakyan A na nasa loob na ng rotonda' },
      { id: 'C', en: 'Both vehicles must stop inside', tl: 'Parehong huminto sa loob' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Traffic circulating inside a rotonda (counter-clockwise in the Philippines) always has the right of way. Approaching vehicles must slow down, yield at the entry line, and merge only when a safe gap opens.',
      tl: 'Ang mga sasakyang umiikot na sa loob ng rotonda ang laging may karapatan sa daan. Dapat magbigay-daan ang mga papasok pa lamang hanggang magkaroon ng ligtas na puwang.',
    },
  },
  {
    id: 'np-03',
    categories: ['non-prof', 'tdc', 'prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'Pavement Marking',
    lawCitation: 'DPWH Pavement Markings Standards / RA 4136 Sec. 41',
    ruleOfThumb: {
      en: 'Double Solid Yellow Line = Strictly NO overtaking from either direction.',
      tl: 'Dobleng Buong Dilaw na Linya = Mahigpit na BAWAL mag-overtake sa magkabilang panig.',
    },
    visualId: 'double-yellow-line',
    visualCaption: {
      en: 'Double Solid Yellow Center Line Marking',
      tl: 'Dobleng Buong Dilaw na Guhit sa Gitna ng Kalsada',
    },
    prompt: {
      en: 'What do double solid yellow lines painted down the center of a two-way highway signify?',
      tl: 'Ano ang kahulugan ng dobleng buong dilaw na linya sa gitna ng dalawang-direksyong kalsada?',
    },
    options: [
      { id: 'A', en: 'Overtaking allowed in daytime', tl: 'May overtaking sa araw lamang' },
      { id: 'B', en: 'No overtaking from either direction', tl: 'Bawal mag-overtake sa magkabilang panig' },
      { id: 'C', en: 'Motorcycles only may overtake', tl: 'Motorsiklo lamang ang pwedeng lumagpas' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Double solid yellow lines mark high-risk zones such as blind curves, crests of hills, and narrow bridges where passing is dangerous. Crossing them to overtake violates RA 4136 Section 41.',
      tl: 'Ang dobleng buong dilaw na linya ay inilalagay sa mga mapanganib na bahagi tulad ng kurbada at tulay. Mahigpit na bawal tumawid dito upang mag-overtake sa ilalim ng RA 4136 Section 41.',
    },
  },
  {
    id: 'np-04',
    categories: ['non-prof', 'prof', 'cde', 'add-code'],
    domain: 'laws-fines',
    lawCitation: 'RA 4136 Sec. 46 — Prohibited Parking Places',
    ruleOfThumb: {
      en: 'No parking within 4 meters of a fire hydrant or driveway entrance.',
      tl: 'Bawal pumarada sa loob ng 4 metro mula sa fire hydrant o pasukan ng driveway.',
    },
    prompt: {
      en: 'Under RA 4136 Section 46, what is the minimum legal distance you must maintain when parking near a fire hydrant?',
      tl: 'Sa ilalim ng RA 4136 Section 46, ano ang pinakamababang legal na distansya na dapat panatilihin kapag pumaparada malapit sa fire hydrant?',
    },
    options: [
      { id: 'A', en: 'At least 1 meter away.', tl: 'Hindi bababa sa 1 metro ang layo.' },
      { id: 'B', en: 'At least 4 meters away.', tl: 'Hindi bababa sa 4 na metro ang layo.' },
      { id: 'C', en: 'At least 10 meters away.', tl: 'Hindi bababa sa 10 metro ang layo.' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'RA 4136 Sec. 46 strictly prohibits parking within 4 meters of a fire hydrant or driveway entrance, and within 6 meters of an intersection of curb lines.',
      tl: 'Ipinagbabawal ng RA 4136 Sec. 46 ang pagparada sa loob ng 4 na metro mula sa fire hydrant o pasukan ng driveway, at sa loob ng 6 na metro mula sa kanto ng interseksyon.',
    },
  },
  {
    id: 'np-05',
    categories: ['non-prof', 'tdc', 'prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'R3-16',
    lawCitation: 'RA 4136 Art. III / JAO 2014-01',
    ruleOfThumb: {
      en: 'Red slash over U-arrow = Strictly No U-Turn.',
      tl: 'Pulang guhit sa ibabaw ng U-arrow = Mahigpit na Bawal Mag-U-Turn.',
    },
    visualId: 'no-u-turn',
    visualCaption: {
      en: 'Regulatory Prohibitive Sign R3-16',
      tl: 'Pagbabawal na Senyas Trapiko R3-16',
    },
    prompt: {
      en: 'When you encounter this prohibitive sign along a divided avenue, what maneuver is forbidden?',
      tl: 'Kapag nakita mo ang senyas na ito sa isang abenida, anong pagmaniobra ang ipinagbabawal?',
    },
    options: [
      { id: 'A', en: 'Making a left turn', tl: 'Pagliko pakaliwa' },
      { id: 'B', en: 'Making a U-turn', tl: 'Pag-ikot o pag-U-turn' },
      { id: 'C', en: 'Changing lanes to the right', tl: 'Paglipat sa kanang linya' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Sign R3-16 (No U-Turn) prohibits drivers from reversing direction via a U-turn at that intersection or median opening due to oncoming traffic risk or narrow clearance.',
      tl: 'Ipinagbabawal ng senyas na R3-16 (No U-Turn) ang pag-ikot pabalik sa kabilang direksyon dahil sa panganib ng kasalubong na trapiko o makipot na daan.',
    },
  },
  {
    id: 'np-06',
    categories: ['non-prof', 'prof', 'tdc', 'signs'],
    domain: 'signs',
    dpwhCode: 'R3-10',
    lawCitation: 'RA 4136 Sec. 41 — Restrictions on Overtaking',
    ruleOfThumb: {
      en: 'Red circle with slash over two cars = No Overtaking zone.',
      tl: 'Pulang bilog na may ekis sa dalawang kotse = Bawal Mag-Overtake.',
    },
    visualId: 'no-overtaking',
    visualCaption: {
      en: 'Regulatory Prohibitive Sign R3-10',
      tl: 'Pagbabawal na Senyas Trapiko R3-10',
    },
    prompt: {
      en: 'What restriction is enforced upon passing this circular regulatory sign?',
      tl: 'Anong pagbabawal ang ipinatutupad kapag nilagpasan ang pabilog na senyas na ito?',
    },
    options: [
      { id: 'A', en: 'No parking on both sides', tl: 'Bawal pumarada sa magkabilang gilid' },
      { id: 'B', en: 'No overtaking; stay in lane', tl: 'Bawal mag-overtake; manatili sa linya' },
      { id: 'C', en: 'Two-way traffic ends ahead', tl: 'Tapos na ang two-way traffic' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Sign R3-10 forbids overtaking other moving motor vehicles along that road stretch, typically installed before blind curves, narrow bridges, or steep upgrades.',
      tl: 'Ipinagbabawal ng senyas na R3-10 ang pag-overtake sa ibang sasakyan sa bahaging iyon ng kalsada, karaniwang inilalagay bago ang mga kurbada o makikipot na tulay.',
    },
  },
  {
    id: 'np-07',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'vehicle-safety',
    lawCitation: 'Filipino Driver’s Manual — Emergency Tire Blowout',
    ruleOfThumb: {
      en: 'Tire Blowout: Grip wheel firmly, ease off gas, DO NOT slam brakes!',
      tl: 'Putok ng Gulong: Hawakan nang mahigpit ang manibela, bitawan ang silinyador, HUWAG biglang pumreno!',
    },
    prompt: {
      en: 'If your front tire suddenly blows out while driving at highway speed, what is the safest immediate response?',
      tl: 'Kung biglang pumutok ang iyong unahang gulong habang mabilis ang takbo sa highway, ano ang pinakaligtas na agarang gawin?',
    },
    options: [
      { id: 'A', en: 'Slam the brake pedal immediately', tl: 'Apakan agad nang malakas ang preno' },
      { id: 'B', en: 'Grip wheel, ease off gas, slow gently', tl: 'Hawakan ang manibela, bitawan ang gas, bumagal' },
      { id: 'C', en: 'Swerve sharply to the shoulder', tl: 'Kabigin agad nang mabilis sa gilid' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Slamming the brakes or swerving sharply during a blowout can cause a rollover or spin-out. Hold the steering wheel firmly, release the gas pedal so engine compression slows the car, and gently brake once speed is controlled.',
      tl: 'Ang biglaang pagpreno o pagkabig ng manibela kapag pumutok ang gulong ay maaaring magdulot ng pagtaob. Hawakan nang mahigpit ang manibela, bitawan ang silinyador, at marahang pumreno kapag kontrolado na ang takbo.',
    },
  },
  {
    id: 'np-08',
    categories: ['non-prof', 'tdc', 'prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'R4-1',
    lawCitation: 'RA 4136 Sec. 35 — Speed Restrictions',
    ruleOfThumb: {
      en: 'Red circle with number = Maximum legal speed under ideal conditions.',
      tl: 'Pulang bilog na may numero = Pinakamataas na legal na bilis sa maayos na kundisyon.',
    },
    visualId: 'speed-limit-60',
    visualCaption: {
      en: 'Maximum Speed Limit Sign (R4-1)',
      tl: 'Senyas ng Pinakamataas na Bilis (R4-1)',
    },
    prompt: {
      en: 'What does this speed limit sign require of drivers along this stretch of highway?',
      tl: 'Ano ang hinihingi ng speed limit sign na ito sa mga tsuper sa bahaging ito ng kalsada?',
    },
    options: [
      { id: 'A', en: 'Minimum speed of 60 km/h', tl: 'Pinakamababang bilis na 60 km/h' },
      { id: 'B', en: 'Maximum legal speed of 60 km/h', tl: 'Pinakamataas na legal na bilis na 60 km/h' },
      { id: 'C', en: '60 km to the next city', tl: '60 km pa sa susunod na lungsod' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Speed limit signs indicate the maximum lawful speed under favorable conditions. Under RA 4136 Sec. 35(a), drivers must still slow down when traffic, rain, or visibility require caution.',
      tl: 'Ang speed limit sign ay nagsasaad ng pinakamataas na legal na bilis sa maayos na kondisyon. Ayon sa RA 4136 Sec. 35(a), dapat pa ring magpabagal kung madulas ang kalsada o masama ang panahon.',
    },
  },
  {
    id: 'np-09',
    categories: ['non-prof', 'prof', 'cde'],
    domain: 'right-of-way',
    lawCitation: 'RA 4136 Sec. 49 — Right of Way for Emergency Vehicles',
    ruleOfThumb: {
      en: 'Siren/Flashing Emergency Vehicle = Pull over to the RIGHT and STOP.',
      tl: 'Sirena ng Emergency Vehicle = Gumilid sa KANAN at HUMINTO hanggang makalagpas.',
    },
    prompt: {
      en: 'When an ambulance, fire truck, or police vehicle approaches with sirens sounding and lights flashing, what must you do?',
      tl: 'Kapag may papalapit na ambulansya, bumbero, o sasakyan ng pulis na may tumutunog na sirena at nakabukas na ilaw, ano ang dapat mong gawin?',
    },
    options: [
      { id: 'A', en: 'Speed up ahead of the ambulance', tl: 'Bilisan at mauna sa ambulansya' },
      { id: 'B', en: 'Pull over to the right and stop', tl: 'Gumilid sa kanan at huminto' },
      { id: 'C', en: 'Stop in the middle of the intersection', tl: 'Huminto sa gitna ng interseksyon' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'RA 4136 Section 49 mandates pulling immediately to the right edge of the highway, clear of any intersection, and stopping until the emergency vehicle has passed.',
      tl: 'Iniuutos ng RA 4136 Section 49 na gumilid agad sa kanang bahagi ng kalsada (malayo sa gitna ng interseksyon) at huminto hanggang makalagpas ang emergency vehicle.',
    },
  },
  {
    id: 'np-10',
    categories: ['non-prof', 'tdc', 'prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'W6-4',
    lawCitation: 'RA 4136 Sec. 42(d) — Railroad Grade Crossings',
    ruleOfThumb: {
      en: 'Railroad Crossing: Slow down, look & listen both ways, NEVER stop on the tracks.',
      tl: 'Tawiran ng Tren: Magpabagal, tumingin at makinig sa magkabilang panig, HUWAG huminto sa riles.',
    },
    visualId: 'railroad-crossing',
    visualCaption: {
      en: 'Advance Railroad Crossing Warning Sign (W6-4)',
      tl: 'Babalang Senyas: Tawiran ng Tren sa Unahan (W6-4)',
    },
    prompt: {
      en: 'What is the proper safety procedure when approaching a railway crossing marked by this warning sign?',
      tl: 'Ano ang tamang pamamaraan ng kaligtasan kapag papalapit sa tawiran ng tren na may ganitong babala?',
    },
    options: [
      { id: 'A', en: 'Speed up to beat the train', tl: 'Bilisan upang maunahan ang tren' },
      { id: 'B', en: 'Slow down, look, listen, stop if needed', tl: 'Magpabagal, tumingin, makinig, huminto kung may tren' },
      { id: 'C', en: 'Drive around lowered crossing gates', tl: 'Umikot sa nakababang harang' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Trains cannot stop quickly. Always slow down, check both directions, ensure room on the far side so you never get trapped on the tracks, and stop fully when signals or gates activate.',
      tl: 'Hindi agad nakakahinto ang tren. Laging magpabagal, tumingin sa magkabilang panig, tiyaking may espasyo sa kabilang dulo, at huminto kung may babala o paparating na tren.',
    },
  },

  // =========================================================================
  // 3. PROFESSIONAL DL — HEAVY VEHICLES, PUVs & CARGO RULES (10 items)
  // =========================================================================
  {
    id: 'pro-01',
    categories: ['prof'],
    domain: 'laws-fines',
    lawCitation: 'RA 10586 — Anti-Drunk and Drugged Driving Act',
    ruleOfThumb: {
      en: 'Professional/PUV/Truck/Motorcycle drivers have a STRICT >0.00% BAC limit!',
      tl: 'Para sa Professional/PUV/Truck/Motorcycle drivers: MAHIGPIT NA 0.00% BAC limit!',
    },
    prompt: {
      en: 'Under RA 10586 (Anti-Drunk and Drugged Driving Act), what is the legal Blood Alcohol Concentration (BAC) limit for drivers of Public Utility Vehicles (PUVs), trucks, buses, and motorcycles?',
      tl: 'Sa ilalim ng RA 10586, ano ang legal na limitasyon ng Blood Alcohol Concentration (BAC) para sa mga drayber ng PUV, trak, bus, at motorsiklo?',
    },
    options: [
      { id: 'A', en: '0.08% BAC', tl: '0.08% BAC' },
      { id: 'B', en: '0.05% BAC', tl: '0.05% BAC' },
      { id: 'C', en: 'Above 0.00% BAC (zero tolerance)', tl: 'Higit sa 0.00% BAC (zero tolerance)' },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'While private passenger car drivers (Non-Prof) have a 0.05% BAC threshold, drivers of trucks, buses, motorcycles, and all PUVs are bound by a strict zero-tolerance rule (above 0.0% BAC is unlawful under RA 10586).',
      tl: 'Bagama’t 0.05% BAC ang limitasyon sa pribadong kotse, mahigpit na zero-tolerance (higit sa 0.0% BAC ay labag sa batas) ang umiiral sa mga drayber ng PUV, trak, bus, at motorsiklo.',
    },
  },
  {
    id: 'pro-02',
    categories: ['prof', 'add-code'],
    transition: 'B-to-C',
    domain: 'laws-fines',
    lawCitation: 'RA 4136 Sec. 34(e) — Projecting Loads / Cargo Overhang',
    ruleOfThumb: {
      en: 'Cargo projecting >1 meter beyond rear: Red Flag (day) / Red Light (night).',
      tl: 'Kargang lampas ng >1 metro sa likod: Pulang Bandila (araw) / Pulang Ilaw (gabi).',
    },
    prompt: {
      en: 'When hauling cargo that extends more than 1 meter beyond the rear bed of a commercial truck, what warning marker is required by law?',
      tl: 'Kapag may kargang lumalampas nang mahigit 1 metro sa likuran ng trak, anong babalang tanda ang itinatakda ng batas?',
    },
    options: [
      { id: 'A', en: 'White cloth by day; hazards at night', tl: 'Puting tela sa araw; hazard sa gabi' },
      { id: 'B', en: 'Red flag by day; red light at night', tl: 'Pulang bandila sa araw; pulang ilaw sa gabi' },
      { id: 'C', en: 'No marker needed below 40 km/h', tl: 'Walang tanda kung mababa sa 40 km/h' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Under RA 4136, any load extending more than 1 meter beyond the rear of the vehicle must carry a clearly visible red flag by day and a red warning light at night.',
      tl: 'Sa ilalim ng RA 4136, ang kargang lumalampas ng higit sa 1 metro sa likuran ng sasakyan ay dapat lagyan ng pulang bandila sa araw at nakikitang pulang ilaw sa gabi.',
    },
  },
  {
    id: 'pro-03',
    categories: ['prof'],
    domain: 'laws-fines',
    lawCitation: 'RA 4136 Sec. 35(b) — Commercial Vehicle Speed Limits',
    ruleOfThumb: {
      en: 'Open Country Roads: 50 km/h for trucks/buses (vs 80 km/h for cars).',
      tl: 'Open Country Roads: 50 km/h para sa mga trak/bus (laban sa 80 km/h para sa kotse).',
    },
    prompt: {
      en: 'Under RA 4136 Section 35, what is the statutory maximum speed limit for motor trucks and passenger buses on open country roads with no blind corners?',
      tl: 'Sa ilalim ng RA 4136 Section 35, ano ang pinakamataas na legal na bilis para sa mga trak at pampasaherong bus sa open country roads?',
    },
    options: [
      { id: 'A', en: '80 km/h', tl: '80 km/h' },
      { id: 'B', en: '50 km/h', tl: '50 km/h' },
      { id: 'C', en: '65 km/h', tl: '65 km/h' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'RA 4136 Sec. 35(b) sets lower speed limits for heavy vehicles due to longer stopping distances: 50 km/h for trucks/buses on open country roads (80 km/h for cars) and 30 km/h on city through streets (40 km/h for cars).',
      tl: 'Itinatakda ng RA 4136 Sec. 35(b) ang 50 km/h para sa trak at bus sa open country roads (80 km/h sa kotse) at 30 km/h sa boulevards (40 km/h sa kotse).',
    },
  },
  {
    id: 'pro-04',
    categories: ['prof'],
    domain: 'laws-fines',
    lawCitation: 'LTFRB / JAO 2014-01 — PUV Loading & Unloading Rules',
    ruleOfThumb: {
      en: 'PUVs must load/unload ONLY at designated stops, completely off the active travel lane.',
      tl: 'Ang PUV ay dapat magsakay at magbaba LAMANG sa itinakdang sakayan/babaan.',
    },
    prompt: {
      en: 'Where should a Public Utility Vehicle (PUV) driver legally stop to pick up or drop off passengers along a city thoroughfare?',
      tl: 'Saan legal na dapat huminto ang drayber ng pampublikong sasakyan (PUV) upang magsakay o magbaba ng pasahero sa pangunahing lansangan?',
    },
    options: [
      { id: 'A', en: 'Anywhere a passenger waves', tl: 'Kahit saan pumara ang pasahero' },
      { id: 'B', en: 'Designated loading/unloading zones only', tl: 'Sa itinakdang loading/unloading zones lamang' },
      { id: 'C', en: 'On top of a pedestrian crosswalk', tl: 'Sa ibabaw ng pedestrian crosswalk' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Illegal loading/unloading outside designated bays or in active traffic lanes violates JAO 2014-01 and LTFRB franchise rules, endangering passengers and causing severe congestion.',
      tl: 'Ang maling pagsasakay at pagbababa sa labas ng takdang loading/unloading zone ay labag sa JAO 2014-01 at nagdudulot ng panganib sa mga pasahero.',
    },
  },
  {
    id: 'pro-05',
    categories: ['prof'],
    domain: 'laws-fines',
    lawCitation: 'RA 8794 — Anti-Overloading Act (MVUC)',
    ruleOfThumb: {
      en: 'Overloading damages roads/brakes and violates RA 8794 axle weight limits.',
      tl: 'Ang overloading ay sumisira sa preno at kalsada at labag sa RA 8794.',
    },
    prompt: {
      en: 'Under RA 8794 (Anti-Overloading Act), what is the primary danger and legal consequence of exceeding the maximum allowable gross vehicle weight (GVW) and axle load?',
      tl: 'Sa ilalim ng RA 8794 (Anti-Overloading Act), ano ang pangunahing panganib at legal na parusa ng paglampas sa itinakdang bigat ng sasakyan (GVW) at axle load?',
    },
    options: [
      { id: 'A', en: 'Better grip and verbal warning only', tl: 'Mas makapit; berbal na paalala lamang' },
      { id: 'B', en: 'Brake failure, road damage, 25% MVUC fine', tl: 'Pagpalya ng preno, sira sa daan, 25% MVUC multa' },
      { id: 'C', en: 'Allowed at night on highways', tl: 'Pinapayagan tuwing gabi sa highway' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'RA 8794 penalizes trucks exceeding the 13,500 kg per-axle limit or vehicle GVW rating. Overloaded trucks suffer catastrophic brake fade on slopes and damage highways and bridges.',
      tl: 'Pinaparusahan ng RA 8794 ang mga trak na lumalampas sa 13,500 kg kada axle o GVW. Nagdudulot ito ng pagpalya ng preno sa lusong at pagkasira ng kalsada.',
    },
  },
  {
    id: 'pro-06',
    categories: ['prof'],
    domain: 'vehicle-safety',
    lawCitation: 'RA 10916 — Road Speed Limiter Act of 2016',
    ruleOfThumb: {
      en: 'RA 10916 mandates functional speed limiters on PUVs, buses, and heavy trucks.',
      tl: 'Iniuutos ng RA 10916 ang paglalagay ng speed limiter sa mga PUV, bus, at mabibigat na trak.',
    },
    prompt: {
      en: 'What does Republic Act No. 10916 require for covered public utility buses, shuttle services, and heavy closed-van trucks?',
      tl: 'Ano ang iniuutos ng Republic Act No. 10916 para sa mga pampasaherong bus, shuttle service, at mabibigat na trak?',
    },
    options: [
      { id: 'A', en: 'Calibrated Road Speed Limiter', tl: 'Gumaganang Road Speed Limiter' },
      { id: 'B', en: 'Removal of side mirrors', tl: 'Pagtanggal ng side mirrors' },
      { id: 'C', en: 'Dark-tinted front windshield', tl: 'Madilim na tint sa windshield' },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'RA 10916 requires covered commercial vehicles to have an LTO-approved speed limiter to curb overspeeding-related crashes. Tampering carries heavy fines and license suspension.',
      tl: 'Iniuutos ng RA 10916 ang pagkakabit ng aprubadong Road Speed Limiter sa mga pampublikong bus at mabibigat na trak upang maiwasan ang overspeeding.',
    },
  },
  {
    id: 'pro-07',
    categories: ['prof'],
    domain: 'vehicle-safety',
    lawCitation: 'LTO Commercial Driving Standards — Fatigue Management',
    ruleOfThumb: {
      en: 'Drowsy driving impairs reaction like alcohol — pull over and rest immediately.',
      tl: 'Ang pagmamaneho nang antok ay kasing-delikado ng lasing — gumilid at magpahinga agad.',
    },
    prompt: {
      en: 'During a long-haul provincial bus or cargo trip, you begin experiencing heavy eyelids and drifting slightly within your lane. What is the only reliable remedy?',
      tl: 'Sa mahabang biyahe ng bus o trak sa probinsya, naramdaman mong bumibigat ang iyong talukap at bahagyang gumagalaw ang sasakyan sa linya. Ano ang tanging mabisang solusyon?',
    },
    options: [
      { id: 'A', en: 'Turn up radio and open window', tl: 'Lakasan ang radyo at buksan ang bintana' },
      { id: 'B', en: 'Pull over, rest, or switch drivers', tl: 'Gumilid, magpahinga, o magpalit ng drayber' },
      { id: 'C', en: 'Drive faster to reach terminal', tl: 'Bilisan upang makarating agad' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Microsleep lasts 3–5 seconds—at 80 km/h, a heavy bus travels over 100 meters blind. Only stopping for rest or switching to a rested reliever driver prevents fatigue crashes.',
      tl: 'Ang microsleep na 3–5 segundo ay sapat upang tumakbo ng higit 100 metro nang walang kontrol. Ang tanging lunas sa antok ay huminto sa ligtas na lugar at magpahinga o magpalit ng drayber.',
    },
  },
  {
    id: 'pro-08',
    categories: ['prof'],
    domain: 'laws-fines',
    lawCitation: 'JAO 2014-01 — Colorum & Out-of-Line Operation',
    ruleOfThumb: {
      en: 'Operating a vehicle for hire without LTFRB CPC/franchise = Colorum violation.',
      tl: 'Ang pamamasada nang walang prangkisa mula sa LTFRB ay paglabag na Colorum.',
    },
    prompt: {
      en: 'What does operating a "Colorum" motor vehicle mean under Joint Administrative Order (JAO) 2014-01?',
      tl: 'Ano ang ibig sabihin ng pagpapatakbo ng "Colorum" na sasakyan sa ilalim ng Joint Administrative Order (JAO) 2014-01?',
    },
    options: [
      { id: 'A', en: 'Repainting a car without updating OR/CR', tl: 'Pagpipintura nang walang update sa OR/CR' },
      { id: 'B', en: 'Operating for hire without LTFRB franchise', tl: 'Pamamasada nang walang prangkisa sa LTFRB' },
      { id: 'C', en: 'Driving a truck in rainy weather', tl: 'Pagmamaneho ng trak sa ulan' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Under JAO 2014-01, Colorum operations carry severe penalties including 3-month vehicle impoundment, heavy fines (up to ₱1,000,000 for buses and ₱200,000 for vans/trucks), and license revocation.',
      tl: 'Sa ilalim ng JAO 2014-01, ang Colorum ay may mabigat na parusa kabilang ang pag-impound nang 3 buwan, malaking multa, at pagkansela ng lisensya.',
    },
  },
  {
    id: 'pro-09',
    categories: ['prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'R2-4',
    lawCitation: 'RA 4136 / MMDA & LGU Truck Ban Ordinances',
    ruleOfThumb: {
      en: 'Red slash over truck silhouette = No Heavy Trucks / Commercial Cargo Prohibited.',
      tl: 'Pulang guhit sa ibabaw ng trak = Bawal ang Mabibigat na Trak sa kalyeng ito.',
    },
    visualId: 'no-trucks',
    visualCaption: {
      en: 'Regulatory Prohibitive Sign: No Trucks (R2-4)',
      tl: 'Pagbabawal na Senyas: Bawal ang Trak (R2-4)',
    },
    prompt: {
      en: 'If you are driving a 6-wheeler cargo truck and encounter this sign at the entrance of a municipal road or flyover, what must you do?',
      tl: 'Kung nagmamaneho ka ng 6-wheeler cargo truck at nakita mo ang senyas na ito sa pasukan ng kalye o flyover, ano ang dapat mong gawin?',
    },
    options: [
      { id: 'A', en: 'Enter carefully if cargo bay is empty', tl: 'Pumasok nang maingat kung walang karga' },
      { id: 'B', en: 'Do not enter; take alternate truck route', tl: 'Huwag pumasok; dumaan sa truck route' },
      { id: 'C', en: 'Use hazard lights below 20 km/h', tl: 'Mag-hazard lights sa 20 km/h pababa' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Sign R2-4 prohibits heavy cargo trucks due to bridge weight capacity limits, low vertical clearance, or local ordinances. Always take the designated alternate truck route.',
      tl: 'Ipinagbabawal ng senyas na R2-4 ang mga mabibigat na trak dahil sa limitasyon ng bigat ng tulay, mababang clearance, o lokal na ordinansa.',
    },
  },
  {
    id: 'pro-10',
    categories: ['prof'],
    domain: 'vehicle-safety',
    lawCitation: 'LTO Heavy Vehicle Cargo Securement Manual',
    ruleOfThumb: {
      en: 'Check cargo straps/chains within the first 50 km and every rest stop.',
      tl: 'Suriin ang tali at kadena ng kargamento pagkalipas ng unang 50 km at sa bawat hinto.',
    },
    prompt: {
      en: 'What is the proper practice when transporting heavy palletized cargo or steel pipes on a flatbed truck?',
      tl: 'Ano ang tamang gawain kapag nagdadala ng mabibigat na kargamento o bakal sa isang flatbed truck?',
    },
    options: [
      { id: 'A', en: 'Place heaviest items on top', tl: 'Ilagay ang pinakamabigat sa itaas' },
      { id: 'B', en: 'Distribute low, lash tightly, recheck at 50 km', tl: 'Ikalat nang mababa, itali, suriin sa 50 km' },
      { id: 'C', en: 'Rely on cargo weight without straps', tl: 'Umasa sa bigat nang walang tali' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'A low, evenly distributed center of gravity prevents rollovers on curves. Cargo settles during initial transit, so inspecting tie-downs within the first 50 km prevents deadly shifting loads.',
      tl: 'Ang mababa at pantay na distribusyon ng bigat ay pumipigil sa pagtaob ng trak sa kurbada. Dapat suriin ang mga tali pagkalipas ng unang 50 km dahil maaaring lumuwag ito.',
    },
  },
];
