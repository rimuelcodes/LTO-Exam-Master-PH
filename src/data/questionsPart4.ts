import type { Question } from '../types';

/**
 * Supplementary Visual Road Signs, Hill/Curb Parking & Quiet-Zone / Courtesy Question Bank (24 items)
 * Covers:
 * - DPWH/LTO Regulatory, Warning & Informative signs with inline SVG visuals
 * - Uphill / Downhill parking with & without a curb (with spoiler-free slope diagrams)
 * - Passing Hospitals, Churches, Schools, Processions, Crosswalks, Floods, Fire Hoses & Yellow Boxes
 */
export const LTO_QUESTIONS_PART_4: Question[] = [
  {
    id: 'vis-01',
    categories: ['tdc', 'non-prof', 'prof', 'cde', 'signs'],
    domain: 'signs',
    dpwhCode: 'R2-8',
    lawCitation: 'RA 4136 & DPWH Road Signs Manual (R2-8)',
    ruleOfThumb: {
      en: 'Red circle + crossed horn = Strict Quiet Zone (hospitals, churches, schools).',
      tl: 'Pulang bilog na may ekis sa busina = Bawal Bumusina (ospital, simbahan, paaralan).',
    },
    visualId: 'no-blowing-horn',
    visualCaption: {
      en: 'DPWH Regulatory Sign R2-8',
      tl: 'DPWH Regulatory Sign R2-8',
    },
    prompt: {
      en: 'What does this regulatory sign mean, and where is it commonly posted?',
      tl: 'Ano ang ibig sabihin ng regulatory sign na ito, at saan ito karaniwang nakapaskil?',
    },
    options: [
      {
        id: 'A',
        en: 'Blow your horn twice to warn pedestrians before passing.',
        tl: 'Bumusina nang dalawang beses upang bigyan ng babala ang mga tao bago dumaan.',
      },
      {
        id: 'B',
        en: 'No Blowing of Horns — strictly observe silence near hospitals, churches, and schools unless preventing an imminent collision.',
        tl: 'Bawal Bumusina — panatilihin ang katahimikan malapit sa ospital, simbahan, at paaralan maliban kung iiwas sa tiyak na banggaan.',
      },
      {
        id: 'C',
        en: 'Only public utility buses and trucks are banned from using air horns.',
        tl: 'Mga pampublikong bus at trak lamang ang pinagbabawalang gumamit ng busina.',
      },
      {
        id: 'D',
        en: 'Music and car stereos must be turned off completely while passing.',
        tl: 'Dapat patayin nang tuluyan ang radyo ng sasakyan habang dumadaan.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'DPWH Sign R2-8 (No Blowing of Horns) designates a quiet zone, typically installed near hospitals, places of worship, schools, and residential zones. Honking is prohibited except in an extreme emergency to avert an imminent crash.',
      tl: 'Ang DPWH Sign R2-8 (Bawal Bumusina) ay nagtatakda ng tahimik na lugar malapit sa ospital, simbahan, at paaralan. Bawal bumusina maliban na lamang sa matinding emergency upang makaiwas sa banggaan.',
    },
  },
  {
    id: 'vis-02',
    categories: ['tdc', 'non-prof', 'prof', 'cde', 'signs'],
    domain: 'right-of-way',
    dpwhCode: 'G4-1',
    lawCitation: 'RA 4136 & Filipino Driver’s Manual (Hospital Zones)',
    ruleOfThumb: {
      en: 'Passing a Hospital: Slow down, keep quiet (no horn), and keep ambulance driveways clear.',
      tl: 'Pagdaan sa Ospital: Magpabagal, huwag bumusina, at huwag harangan ang pasukan ng ambulansya.',
    },
    visualId: 'hospital',
    visualCaption: {
      en: 'DPWH Informative Sign G4-1 (Hospital Zone)',
      tl: 'DPWH Informative Sign G4-1 (Lugar ng Ospital)',
    },
    prompt: {
      en: 'You see this blue informative sign ahead while approaching a hospital. What is the proper driving behavior?',
      tl: 'Nakita mo ang asul na senyas na ito habang papalapit sa isang ospital. Ano ang tamang gawin ng drayber?',
    },
    options: [
      {
        id: 'A',
        en: 'Accelerate quickly past the entrance so you clear the area faster.',
        tl: 'Bilisan ang takbo upang agad makalampas sa harapan ng ospital.',
      },
      {
        id: 'B',
        en: 'Use short horn blasts to alert patients and hospital staff crossing the driveway.',
        tl: 'Gumamit ng maiikling busina upang bigyan ng babala ang mga tumatawid na pasyente.',
      },
      {
        id: 'C',
        en: 'Slow down, avoid unnecessary honking, watch for patients or emergency vehicles, and never block the hospital driveway.',
        tl: 'Magpabagal, iwasan ang pagbusina, maging alerto sa mga pasyente o ambulansya, at huwag kailanman harangan ang pasukan ng ospital.',
      },
      {
        id: 'D',
        en: 'Park along the hospital curb with hazard lights on while waiting for a passenger.',
        tl: 'Pumarada sa gilid ng ospital nang naka-hazard lights habang naghihintay ng pasahero.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Hospital zones require quiet, cautious driving. Drivers must lower their speed, refrain from blowing the horn, immediately yield to ambulances with sirens or flashing lights, and keep emergency entrances unobstructed at all times.',
      tl: 'Ang lugar ng ospital ay nangangailangan ng maingat at tahimik na pagmamaneho. Magpabagal, huwag bumusina, agad magbigay-daan sa mga ambulansya, at huwag harangan ang daanan ng emergency.',
    },
  },
  {
    id: 'vis-03',
    categories: ['tdc', 'non-prof', 'prof', 'cde', 'signs'],
    domain: 'right-of-way',
    dpwhCode: 'G4-5',
    lawCitation: 'Filipino Driver’s Manual (Quiet Zones & Places of Worship)',
    ruleOfThumb: {
      en: 'Passing a Church: Reduce speed, avoid honking, and yield to crossing worshippers.',
      tl: 'Pagdaan sa Simbahan: Magpabagal, iwasan ang busina, at magbigay-daan sa mga nagsisimba.',
    },
    visualId: 'church-zone',
    visualCaption: {
      en: 'DPWH Informative Sign G4-5 (Church / Place of Worship)',
      tl: 'DPWH Informative Sign G4-5 (Simbahan / Bahay-Sambahan)',
    },
    prompt: {
      en: 'When driving past a church or place of worship marked by this sign, especially during services, what must you do?',
      tl: 'Kapag dumadaan sa simbahan o bahay-sambahan na may ganitong senyas, lalo na tuwing may misa o pagsamba, ano ang dapat mong gawin?',
    },
    options: [
      {
        id: 'A',
        en: 'Reduce speed, refrain from unnecessary honking, and watch closely for elderly persons, children, and crowds crossing.',
        tl: 'Magpabagal, iwasan ang hindi kailangang pagbusina, at maging alerto sa mga nakatatanda, bata, at pulutong ng mga taong tumatawid.',
      },
      {
        id: 'B',
        en: 'Honk continuously to warn exiting churchgoers to stay on the sidewalk.',
        tl: 'Tuloy-tuloy na bumusina upang manatili sa bangketa ang mga lumalabas sa simbahan.',
      },
      {
        id: 'C',
        en: 'Maintain highway speed of 60 km/h as long as the road ahead looks clear.',
        tl: 'Panatilihin ang bilis na 60 km/h basta mukhang maluwag ang daan.',
      },
      {
        id: 'D',
        en: 'Rev the engine loudly so pedestrians hear your vehicle approaching.',
        tl: 'Paugungin nang malakas ang makina upang marinig ng mga tao ang iyong pagdating.',
      },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'Churches and houses of worship are designated quiet and high-pedestrian zones. Courteous, defensive driving requires slowing down, keeping engine noise and horns silent, and yielding patiently to worshippers—including seniors and children—entering or leaving the premises.',
      tl: 'Ang mga simbahan at bahay-sambahan ay tahimik na lugar at maraming tumatawid. Bilang disiplinado at defensive driver, magpabagal, huwag bumusina, at mapagpasensyang magbigay-daan sa mga nagsisimba lalo na sa matatanda at bata.',
    },
  },
  {
    id: 'vis-04',
    categories: ['tdc', 'non-prof', 'add-code', 'prof', 'signs'],
    transition: 'A-to-B',
    domain: 'vehicle-safety',
    lawCitation: 'Filipino Driver’s Manual (Parking on Grades / Hills)',
    ruleOfThumb: {
      en: 'UPHILL + CURB = Turn front wheels AWAY from the curb (to the LEFT) — "Up, Up, and Away!"',
      tl: 'PA-AHON + MAY BANGKETA = Ipaling ang gulong PALAYO sa bangketa (PAKALIWA).',
    },
    visualId: 'parking-uphill-curb',
    visualCaption: {
      en: 'Scenario: Parking Uphill WITH a Concrete Curb',
      tl: 'Sitwasyon: Pagparada nang Pa-ahon na MAY Bangketa (Curb)',
    },
    prompt: {
      en: 'When parking UPHILL on a street WITH a curb (as shown in the diagram), which way must you turn your front wheels before setting the parking brake?',
      tl: 'Kapag pumaparada nang PA-AHON sa kalsadang MAY bangketa (tulad ng nasa larawan), saan dapat nakapaling ang mga gulong sa harap bago iangat ang handbrake?',
    },
    options: [
      {
        id: 'A',
        en: 'Keep the front wheels completely straight ahead.',
        tl: 'Panatilihing tuwid na tuwid paharap ang mga gulong sa harap.',
      },
      {
        id: 'B',
        en: 'Turn the front wheels sharply TOWARD the curb (to the right).',
        tl: 'Ipaling nang todo ang mga gulong PAPUNTA sa bangketa (pakanan).',
      },
      {
        id: 'C',
        en: 'Leave the transmission in Neutral so the curb alone holds the vehicle.',
        tl: 'Iwan sa Neutral ang kambyo upang ang bangketa na lamang ang pumigil sa sasakyan.',
      },
      {
        id: 'D',
        en: 'Turn the front wheels AWAY from the curb (to the left) and gently let the tire back-rest against the curb, then engage the handbrake and 1st/Park gear.',
        tl: 'Ipaling ang mga gulong PALAYO sa bangketa (pakaliwa) upang ang likod ng gulong ang sasandal sa bangketa kung aatras, saka ihila ang handbrake at ilagay sa 1st/Park.',
      },
    ],
    correctOptionId: 'D',
    explanation: {
      en: 'Remember "Up, Up, and Away!" When parked uphill WITH a curb, turning the front wheels AWAY from the curb (to the left in right-hand traffic) ensures that if the brakes fail and gravity pulls the car backward, the rear of the front right tire immediately wedges against the curb and stops the car from rolling into traffic.',
      tl: 'Tandaan ang "Up, Up, and Away!" Kapag nakaparada nang pa-ahon na may bangketa, ang pagpaling ng gulong sa harap PALAYO sa bangketa (pakaliwa) ang magsisigurong sasandal ang gulong sa bangketa kung sakaling pumalya ang handbrake.',
    },
  },
  {
    id: 'vis-05',
    categories: ['tdc', 'non-prof', 'add-code', 'prof', 'signs'],
    transition: 'A-to-B',
    domain: 'vehicle-safety',
    lawCitation: 'Filipino Driver’s Manual (Parking on Grades / Hills)',
    ruleOfThumb: {
      en: 'DOWNHILL + CURB = Turn front wheels TOWARD the curb (to the RIGHT) + Reverse/Park gear.',
      tl: 'PA-LUSONG + MAY BANGKETA = Ipaling ang gulong PAPUNTA sa bangketa (PAKANAN) + Reverse/Park.',
    },
    visualId: 'parking-downhill-curb',
    visualCaption: {
      en: 'Scenario: Parking Downhill WITH a Concrete Curb',
      tl: 'Sitwasyon: Pagparada nang Pa-lusong na MAY Bangketa (Curb)',
    },
    prompt: {
      en: 'When parking DOWNHILL on a street WITH a curb (as illustrated), how should you position your front wheels and transmission?',
      tl: 'Kapag pumaparada nang PA-LUSONG sa kalsadang MAY bangketa (tulad ng nasa larawan), paano dapat nakaposisyon ang iyong gulong sa harap at kambyo?',
    },
    options: [
      {
        id: 'A',
        en: 'Turn the front wheels AWAY from the curb (to the left) and leave in 1st gear.',
        tl: 'Ipaling ang gulong PALAYO sa bangketa (pakaliwa) at ilagay sa 1st gear.',
      },
      {
        id: 'B',
        en: 'Turn the front wheels TOWARD the curb (to the right), engage the parking brake firmly, and shift into Reverse (manual) or Park (automatic).',
        tl: 'Ipaling ang gulong PAPUNTA sa bangketa (pakanan), ihila nang mahigpit ang handbrake, at ilagay sa Reverse (manual) o Park (automatic).',
      },
      {
        id: 'C',
        en: 'Keep the front wheels straight and rely solely on the parking brake.',
        tl: 'Panatilihing tuwid ang gulong at umasa lamang sa handbrake.',
      },
      {
        id: 'D',
        en: 'Leave the engine idling with hazard lights flashing while parked.',
        tl: 'Iwang umaandar ang makina nang nakabukas ang hazard lights habang nakaparada.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'When parking downhill with a curb, turn the front wheels TOWARD the curb (to the right). If the parking brake fails and the vehicle rolls forward, the front right tire will immediately catch against the curb instead of rolling out into active traffic. Always set the handbrake and shift to Reverse (MT) or Park (AT).',
      tl: 'Sa pagparada nang pa-lusong na may bangketa, ipaling ang gulong sa harap PAPUNTA sa bangketa (pakanan) upang ang bangketa ang pumigil sa sasakyan kung ito ay gagalaw pasulong. Siguraduhing naka-handbrake at naka-Reverse (manual) o Park (automatic).',
    },
  },
  {
    id: 'vis-06',
    categories: ['tdc', 'non-prof', 'add-code', 'prof', 'signs'],
    transition: 'A-to-B',
    domain: 'vehicle-safety',
    lawCitation: 'Filipino Driver’s Manual (Hill Parking Without a Curb)',
    ruleOfThumb: {
      en: 'NO CURB (Uphill OR Downhill) = Always turn front wheels TOWARD the right shoulder/edge.',
      tl: 'WALANG BANGKETA (Pa-ahon man o Pa-lusong) = Laging ipaling ang gulong PAKANAN (papunta sa gilid ng daan).',
    },
    visualId: 'parking-no-curb',
    visualCaption: {
      en: 'Scenario: Parking on a Hill WITHOUT a Curb (Soft Shoulder)',
      tl: 'Sitwasyon: Pagparada sa Matarik nang WALANG Bangketa',
    },
    prompt: {
      en: 'You need to park on an uphill or downhill provincial road that has NO curb—only a dirt or grass shoulder. Which direction should you turn your front wheels?',
      tl: 'Kailangan mong pumarada sa pa-ahon o pa-lusong na kalsada sa probinsya na WALANG bangketa (lupa o damuhan lamang ang gilid). Saan mo dapat ipaling ang mga gulong sa harap?',
    },
    options: [
      {
        id: 'A',
        en: 'Turn the front wheels to the LEFT (toward the center of the road).',
        tl: 'Ipaling ang mga gulong sa harap PAKALIWA (papunta sa gitna ng kalsada).',
      },
      {
        id: 'B',
        en: 'Keep the front wheels straight ahead so the car rolls in a straight line.',
        tl: 'Panatilihing tuwid ang gulong upang dumiretso lamang ang sasakyan kung gagalaw.',
      },
      {
        id: 'C',
        en: 'Always turn the front wheels to the RIGHT (toward the shoulder/edge of the road) so the vehicle rolls off the roadway if the brakes fail.',
        tl: 'Laging ipaling ang mga gulong sa harap PAKANAN (papunta sa gilid ng daan) upang lumabas sa kalsada ang sasakyan at hindi sa gitna ng trapiko kung pumalya ang preno.',
      },
      {
        id: 'D',
        en: 'Wheel angle does not matter as long as you place small pebbles behind the tires.',
        tl: 'Hindi mahalaga ang direksyon ng gulong basta may maliliit na bato sa likod nito.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Whenever there is NO curb—whether parked uphill OR downhill—always turn the front wheels TOWARD the right shoulder/edge of the road. Without a curb to stop the tire, turning left would cause a runaway vehicle to swing straight into oncoming traffic.',
      tl: 'Kapag WALANG bangketa—pa-ahon man o pa-lusong—laging ipaling ang gulong PAKANAN patungo sa gilid ng kalsada. Kung nakapaling ito pakaliwa, papasok ang sasakyan sa gitna ng trapiko kapag pumalya ang handbrake.',
    },
  },
  {
    id: 'vis-07',
    categories: ['tdc', 'non-prof', 'prof', 'cde', 'signs'],
    domain: 'signs',
    dpwhCode: 'R5-4',
    lawCitation: 'DPWH Road Signs Manual (R5-4) & MMDA / LTO JAO 2014-01',
    ruleOfThumb: {
      en: 'Red X inside a circle = NO STOPPING ANYTIME (even for 5 seconds of drop-off).',
      tl: 'Pulang X sa loob ng bilog = BAWAL HUMINTO KAILANMAN (kahit saglit na pagbaba ng pasahero).',
    },
    visualId: 'no-stopping',
    visualCaption: {
      en: 'DPWH Regulatory Sign R5-4',
      tl: 'DPWH Regulatory Sign R5-4',
    },
    prompt: {
      en: 'How does this "No Stopping" (red X) regulatory sign differ from a standard "No Parking" (red slash) sign?',
      tl: 'Ano ang pinagkaiba ng senyas na "No Stopping" (pulang X) sa karaniwang "No Parking" (isang guhit)?',
    },
    options: [
      {
        id: 'A',
        en: 'You may not stop your vehicle here even briefly to load or unload passengers, except when obeying a traffic signal, enforcer, or avoiding a collision.',
        tl: 'Bawal huminto rito kahit saglit para magsakay o magbaba ng pasahero, maliban kung pinahinto ng traffic light, enforcer, o upang maiwasan ang aksidente.',
      },
      {
        id: 'B',
        en: 'You may stop up to 3 minutes as long as your hazard lights are blinking.',
        tl: 'Maaaring huminto nang hanggang 3 minuto basta nakabukas ang hazard lights.',
      },
      {
        id: 'C',
        en: 'It only applies to private vehicles; PUVs may still stop to pick up commuters.',
        tl: 'Para lamang ito sa mga pribadong sasakyan; maaari pa ring huminto ang mga PUV.',
      },
      {
        id: 'D',
        en: 'It marks an upcoming railroad crossing intersection.',
        tl: 'Nagpapahiwatig ito ng paparating na riles ng tren.',
      },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'A single diagonal slash over a "P" means No Parking (brief active loading/unloading may be allowed). A full red "X" means No Stopping Anytime—stricter than No Parking—prohibiting any halt whatsoever except to obey traffic controls or prevent an accident.',
      tl: 'Mas mahigpit ang pulang "X" (No Stopping Anytime) kaysa sa No Parking. Ipinagbabawal nito kahit ang ilang segundong paghinto para magbaba o magsakay, maliban kung may traffic light, utos ng enforcer, o emergency.',
    },
  },
  {
    id: 'vis-08',
    categories: ['tdc', 'non-prof', 'prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'R3-13',
    lawCitation: 'DPWH Road Signs Manual (R3-13) & JAO 2014-01',
    ruleOfThumb: {
      en: 'Crossed left arrow = NO LEFT TURN; proceed ahead to a permitted turn or U-turn slot.',
      tl: 'Ekis sa kaliwang palaso = BAWAL LUMIKO PAKALIWA; dumiretso sa tamang likuan.',
    },
    visualId: 'no-left-turn',
    visualCaption: {
      en: 'DPWH Regulatory Sign R3-13',
      tl: 'DPWH Regulatory Sign R3-13',
    },
    prompt: {
      en: 'You encounter this regulatory sign at a major intersection, and your destination is on the left street. What must you do?',
      tl: 'Nakita mo ang regulatory sign na ito sa isang malaking interseksyon, ngunit nasa kaliwang kalye ang iyong pupuntahan. Ano ang dapat mong gawin?',
    },
    options: [
      {
        id: 'A',
        en: 'Turn left quickly as soon as oncoming traffic clears.',
        tl: 'Lumiko nang mabilis pakaliwa kapag walang kasalubong na sasakyan.',
      },
      {
        id: 'B',
        en: 'Make a U-turn inside the intersection box instead.',
        tl: 'Mag-U-turn na lamang sa mismong gitna ng interseksyon.',
      },
      {
        id: 'C',
        en: 'Turn left only if it is past 10:00 PM and no enforcer is visible.',
        tl: 'Lumiko pakaliwa kung lampas alas-10 ng gabi at walang bantay na enforcer.',
      },
      {
        id: 'D',
        en: 'Proceed straight and use the next permitted intersection, service road, or designated U-turn slot.',
        tl: 'Dumiretso at gumamit ng susunod na pinapayagang likuan, service road, o nakatalagang U-turn slot.',
      },
    ],
    correctOptionId: 'D',
    explanation: {
      en: 'DPWH Sign R3-13 strictly prohibits making a left turn at the junction (and prohibits U-turns unless otherwise indicated) to prevent cross-traffic collisions and congestion. Drivers must continue straight and reroute legally.',
      tl: 'Mahigpit na ipinagbabawal ng DPWH Sign R3-13 ang pagliko pakaliwa sa interseksyong ito upang maiwasan ang banggaan at pagsisikip ng trapiko. Dumiretso at humanap ng legal na likuan o U-turn slot.',
    },
  },
  {
    id: 'vis-09',
    categories: ['tdc', 'non-prof', 'prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'R3-14',
    lawCitation: 'DPWH Road Signs Manual (R3-14) & JAO 2014-01',
    ruleOfThumb: {
      en: 'Crossed right arrow = NO RIGHT TURN (even when the traffic light is green).',
      tl: 'Ekis sa kanang palaso = BAWAL LUMIKO PAKANAN (kahit berde ang traffic light).',
    },
    visualId: 'no-right-turn',
    visualCaption: {
      en: 'DPWH Regulatory Sign R3-14',
      tl: 'DPWH Regulatory Sign R3-14',
    },
    prompt: {
      en: 'What does this regulatory sign command when approaching an intersection?',
      tl: 'Ano ang ipinag-uutos ng regulatory sign na ito kapag papalapit sa isang interseksyon?',
    },
    options: [
      {
        id: 'A',
        en: 'Right turns are allowed only on a red light after stopping.',
        tl: 'Pinapayagan ang pagliko pakanan kapag pula lamang ang ilaw.',
      },
      {
        id: 'B',
        en: 'No Right Turn — turning right into the cross street is strictly prohibited.',
        tl: 'Bawal Lumiko Pakanan — mahigpit na ipinagbabawal ang pagliko pakanan sa kalyeng iyon.',
      },
      {
        id: 'C',
        en: 'Sharp curve to the right ahead; keep right.',
        tl: 'May matalim na kurbada pakanan sa unahan; manatili sa kanan.',
      },
      {
        id: 'D',
        en: 'Only motorcycles and bicycles may turn right.',
        tl: 'Mga motorsiklo at bisikleta lamang ang pinapayagang lumiko pakanan.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'DPWH Sign R3-14 (No Right Turn) forbids all vehicles from turning right at that intersection—often because the intersecting road is a one-way street coming toward you or a pedestrian-only corridor.',
      tl: 'Ipinagbabawal ng DPWH Sign R3-14 (Bawal Lumiko Pakanan) ang pagliko pakanan ng lahat ng sasakyan—kadalasan dahil one-way na pasalubong ang kalyeng iyon o eksklusibo lamang sa mga tao.',
    },
  },
  {
    id: 'vis-10',
    categories: ['tdc', 'non-prof', 'prof', 'cde', 'signs'],
    domain: 'signs',
    dpwhCode: 'R2-1',
    lawCitation: 'RA 4136 & DPWH Road Signs Manual (R2-1)',
    ruleOfThumb: {
      en: 'White arrow on rectangular ONE WAY sign = Travel strictly in the arrow’s direction.',
      tl: 'Puting palaso na may ONE WAY = Sa direksyon lamang ng palaso maaaring dumaan.',
    },
    visualId: 'one-way-right',
    visualCaption: {
      en: 'DPWH Regulatory Sign R2-1 (One-Way Traffic)',
      tl: 'DPWH Regulatory Sign R2-1 (One-Way na Daan)',
    },
    prompt: {
      en: 'What does this black-and-white regulatory sign indicate about the roadway you are about to enter?',
      tl: 'Ano ang ipinapahiwatig ng itim-at-puting regulatory sign na ito tungkol sa kalsadang iyong papasukan?',
    },
    options: [
      {
        id: 'A',
        en: 'Two-way traffic begins; expect oncoming vehicles from the right.',
        tl: 'Nagsisimula ang two-way traffic; asahan ang mga kasalubong mula sa kanan.',
      },
      {
        id: 'B',
        en: 'It is a suggested shortcut to the right, though left turns are optional.',
        tl: 'Isa lamang itong rekomendadong daan pakanan ngunit puwede pa ring kumaliwa.',
      },
      {
        id: 'C',
        en: 'Traffic on that street moves strictly in ONE direction (to the right); driving against the arrow is illegal counterflow.',
        tl: 'Isang direksyon lamang (pakanan) ang daloy ng trapiko sa kalyeng iyon; bawal at mapanganib ang pagsalubong (counterflow).',
      },
      {
        id: 'D',
        en: 'Detour route exclusively for heavy commercial trucks.',
        tl: 'Alternatibong ruta para lamang sa mabibigat na trak.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'DPWH Sign R2-1 (One-Way) legally mandates that all traffic on the street flows solely in the direction pointed by the arrow. Turning or driving against a one-way sign constitutes reckless driving / counterflow under LTO regulations.',
      tl: 'Itinatakda ng DPWH Sign R2-1 (One-Way) na isang direksyon lamang ang daloy ng sasakyan ayon sa turo ng palaso. Ang pagpasok nang pasalubong ay isang mabigat na paglabag (counterflow / reckless driving).',
    },
  },
  {
    id: 'vis-11',
    categories: ['tdc', 'non-prof', 'prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'R2-3',
    lawCitation: 'DPWH Road Signs Manual (R2-3 — Mandatory Direction)',
    ruleOfThumb: {
      en: 'Blue circle with downward-right white arrow = KEEP RIGHT of the island or divider.',
      tl: 'Asul na bilog na may puting palasong pakanan-pababa = MANATILI SA KANAN ng island o divider.',
    },
    visualId: 'keep-right',
    visualCaption: {
      en: 'DPWH Mandatory Regulatory Sign R2-3',
      tl: 'DPWH Mandatory Regulatory Sign R2-3',
    },
    prompt: {
      en: 'You see this circular blue sign mounted at the nose of a concrete center island. What does it require you to do?',
      tl: 'Nakita mo ang pabilog na asul na senyas na ito sa dulo ng isang kongkretong center island. Ano ang hinihingi nitong gawin mo?',
    },
    options: [
      {
        id: 'A',
        en: 'Keep Right — pass strictly to the right side of the traffic island, median, or road obstruction.',
        tl: 'Manatili sa Kanan (Keep Right) — dumaan lamang sa kanang bahagi ng traffic island, divider, o harang sa kalsada.',
      },
      {
        id: 'B',
        en: 'Pull over to the right shoulder immediately and stop your engine.',
        tl: 'Tumabi agad sa kanang gilid ng kalsada at patayin ang makina.',
      },
      {
        id: 'C',
        en: 'Make a sharp 90-degree right turn onto a side street.',
        tl: 'Lumiko nang matalim na 90-degree pakanan sa isang maliit na kalye.',
      },
      {
        id: 'D',
        en: 'Right lane ends; merge immediately into the leftmost lane.',
        tl: 'Matatapos na ang kanang linya; lumipat agad sa pinakakaliwang linya.',
      },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'Blue circular signs with white arrows are Mandatory Regulatory Signs. DPWH Sign R2-3 (Keep Right) requires all approaching vehicles to pass to the right of the center island, bridge pier, or road obstruction to stay in the proper traffic flow.',
      tl: 'Ang mga asul na bilog na may puting palaso ay Mandatory Regulatory Signs. Ipinag-uutos ng DPWH Sign R2-3 (Keep Right) na dumaan sa kanang bahagi ng center island o harang upang maiwasan ang pagpasok sa kasalubong na linya.',
    },
  },
  {
    id: 'vis-12',
    categories: ['tdc', 'non-prof', 'prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'W4-1',
    lawCitation: 'DPWH Road Signs Manual (W4-1 — Road Width Warning)',
    ruleOfThumb: {
      en: 'Red-bordered warning triangle with converging lines = ROAD NARROWS AHEAD (slow down, no overtaking).',
      tl: 'Tatsulok na babala na may papalapit na linya = KUMIKITID ANG KALSADA SA UNAHAN (magpabagal, bawal mag-overtake).',
    },
    visualId: 'road-narrows',
    visualCaption: {
      en: 'DPWH Warning Sign W4-1',
      tl: 'DPWH Warning Sign W4-1',
    },
    prompt: {
      en: 'What hazard does this triangular warning sign alert you to ahead?',
      tl: 'Anong panganib sa unahan ang ibinababala ng tatsulok na senyas na ito?',
    },
    options: [
      {
        id: 'A',
        en: 'A divided highway is beginning with extra lanes ahead.',
        tl: 'Magsisimula ang malapad na highway na may dagdag na linya.',
      },
      {
        id: 'B',
        en: 'Expressway toll plaza gates ahead.',
        tl: 'May papalapit na toll plaza sa expressway.',
      },
      {
        id: 'C',
        en: 'Railroad crossing tracks directly ahead.',
        tl: 'May tawiran ng riles ng tren sa unahan.',
      },
      {
        id: 'D',
        en: 'Road Narrows Ahead — reduce speed, prepare to merge smoothly, and do not overtake.',
        tl: 'Kumikitid ang Kalsada sa Unahan — magpabagal, maghandang mag-merge nang maayos, at huwag mag-overtake.',
      },
    ],
    correctOptionId: 'D',
    explanation: {
      en: 'DPWH Warning Sign W4-1 warns that the pavement width decreases ahead (such as approaching a narrow bridge or bottleneck). Slow down early, watch oncoming vehicles, and never attempt to overtake.',
      tl: 'Nagbababala ang DPWH Sign W4-1 na kumikitid ang lapad ng kalsada sa unahan (tulad ng makitid na tulay). Magpabagal nang maaga, bantayan ang kasalubong, at huwag mag-overtake.',
    },
  },
  {
    id: 'vis-13',
    categories: ['tdc', 'non-prof', 'prof', 'cde', 'signs'],
    domain: 'signs',
    dpwhCode: 'W5-6',
    lawCitation: 'DPWH Road Signs Manual (W5-6 — Two-Way Traffic Ahead)',
    ruleOfThumb: {
      en: 'Opposing vertical arrows in warning triangle = TWO-WAY TRAFFIC AHEAD (stay right, expect oncoming cars).',
      tl: 'Magkasalungat na palaso sa tatsulok = DALAWANG DIREKSYON NG TRAPIKO (manatili sa kanan).',
    },
    visualId: 'two-way-traffic',
    visualCaption: {
      en: 'DPWH Warning Sign W5-6',
      tl: 'DPWH Warning Sign W5-6',
    },
    prompt: {
      en: 'When transitioning off a one-way street or divided highway, you spot this warning sign. What does it mean?',
      tl: 'Habang paalis sa isang one-way street o divided highway, nakita mo ang warning sign na ito. Ano ang kahulugan nito?',
    },
    options: [
      {
        id: 'A',
        en: 'Passing is permitted on both the left and right shoulders.',
        tl: 'Pinapayagan ang pag-overtake sa kaliwa at kanang gilid ng daan.',
      },
      {
        id: 'B',
        en: 'Two-Way Traffic Ahead — you are entering an undivided road with oncoming vehicles in the opposing lane; keep strictly to the right.',
        tl: 'Two-Way Traffic sa Unahan — papasok ka sa kalsadang may kasalubong na sasakyan sa kabilang linya; manatili sa kanang linya.',
      },
      {
        id: 'C',
        en: 'Steep hill up and down ahead.',
        tl: 'May matarik na ahon at lusong sa unahan.',
      },
      {
        id: 'D',
        en: 'Pedestrian overpass with two staircases ahead.',
        tl: 'May tawirang tulay ng tao sa unahan.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'DPWH Sign W5-6 alerts drivers that a one-way or divided roadway is ending and two-way undivided traffic begins ahead. Immediately move into the right-hand lane and expect oncoming traffic in the left lane.',
      tl: 'Binibigyan ng babala ng DPWH Sign W5-6 ang mga drayber na matatapos na ang one-way o divided road at magkakaroon na ng kasalubong na trapiko. Agad lumipat sa kanang linya at maging maingat sa kasalubong.',
    },
  },
  {
    id: 'vis-14',
    categories: ['tdc', 'non-prof', 'prof', 'add-code', 'signs'],
    transition: 'B-to-A',
    domain: 'signs',
    dpwhCode: 'W1-5',
    lawCitation: 'DPWH Road Signs Manual (W1-5 — Winding Road)',
    ruleOfThumb: {
      en: 'S-shaped snaking arrow in warning triangle = WINDING ROAD AHEAD (slow down before curves, stay in lane).',
      tl: 'Pakurbang palaso sa tatsulok = PASIKOT-SIKOT NA DAAN SA UNAHAN (magpabagal at manatili sa sariling linya).',
    },
    visualId: 'winding-road',
    visualCaption: {
      en: 'DPWH Warning Sign W1-5',
      tl: 'DPWH Warning Sign W1-5',
    },
    prompt: {
      en: 'What does this warning sign indicate, and how should you adjust your driving?',
      tl: 'Ano ang ibinababala ng senyas na ito, at paano mo dapat iakma ang iyong pagmamaneho?',
    },
    options: [
      {
        id: 'A',
        en: 'Slippery road due to oil spills; pump your brakes rapidly.',
        tl: 'Madulas ang kalsada dahil sa langis; mabilis na bombahin ang preno.',
      },
      {
        id: 'B',
        en: 'A single mild bend to the left; speed up to maintain momentum.',
        tl: 'Isang bahagyang kurbada pakaliwa; dagdagan ang bilis upang hindi mawalan ng bwelo.',
      },
      {
        id: 'C',
        en: 'Winding Road Ahead (series of reverse curves) — reduce speed before entering the curves, stay inside your lane, and never overtake.',
        tl: 'Pasikot-sikot na Kalsada sa Unahan — magpabagal bago pumasok sa mga kurbada, manatili sa sariling linya, at huwag mag-overtake.',
      },
      {
        id: 'D',
        en: 'Zigzag parking bays available on both sides of the highway.',
        tl: 'May mga zigzag parking bay sa magkabilang gilid ng highway.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'DPWH Sign W1-5 warns of three or more successive reverse curves ahead (common along Kennon Road, Marcos Highway, and provincial mountain passes). Slow down BEFORE each curve, avoid cutting into the opposite lane, and never overtake on blind curves.',
      tl: 'Nagbababala ang DPWH Sign W1-5 ng sunod-sunod na matatalim na kurbada sa unahan. Magpabagal BAGO pumasok sa bawat kurbada, huwag kumain ng kabilang linya, at bawal mag-overtake.',
    },
  },
  {
    id: 'vis-15',
    categories: ['tdc', 'non-prof', 'prof', 'signs'],
    domain: 'signs',
    dpwhCode: 'W5-4',
    lawCitation: 'DPWH Road Signs Manual (W5-4 — Falling Rocks / Landslide)',
    ruleOfThumb: {
      en: 'Slope with tumbling rocks in warning triangle = FALLING ROCKS ZONE (scan pavement, never park under cliffs).',
      tl: 'Bangin na may bumabagsak na bato sa tatsulok = LUGAR NA MAY GUMUGUHONG BATO (huwag huminto o pumarada rito).',
    },
    visualId: 'falling-rocks',
    visualCaption: {
      en: 'DPWH Warning Sign W5-4',
      tl: 'DPWH Warning Sign W5-4',
    },
    prompt: {
      en: 'While driving through a mountainous provincial highway, you pass this sign. What precaution must you take?',
      tl: 'Habang nagmamaneho sa bulubunduking highway sa probinsya, nadaanan mo ang senyas na ito. Anong pag-iingat ang dapat mong gawin?',
    },
    options: [
      {
        id: 'A',
        en: 'Falling Rocks / Landslide Zone — stay alert for rocks or debris on the roadway, reduce speed, and never stop or park beneath the cliff.',
        tl: 'Lugar na May Bumabagsak na Bato / Landslide — maging alerto sa mga bato o guho sa kalsada, magpabagal, at huwag kailanman huminto o pumarada sa ilalim ng bangin.',
      },
      {
        id: 'B',
        en: 'Stop beside the cliff during heavy rain to wait for better visibility.',
        tl: 'Huminto sa tabi ng bangin habang malakas ang ulan upang maghintay na humupa ito.',
      },
      {
        id: 'C',
        en: 'Quarry truck loading zone; sound your horn continuously.',
        tl: 'Lugar ng kargahan ng trak ng buhangin; bumusina nang tuloy-tuloy.',
      },
      {
        id: 'D',
        en: 'Gravel road surface ahead; accelerate to avoid getting stuck.',
        tl: 'Graba ang kalsada sa unahan; bilisan ang takbo upang hindi mabalaho.',
      },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'DPWH Sign W5-4 warns of loose rocks or landslides along mountain cuts. Drivers should scan the pavement ahead for fallen stones, keep a safe controllable speed, and never park or linger under unstable slopes—especially during or after heavy rain.',
      tl: 'Nagbababala ang DPWH Sign W5-4 ng posibleng pagguho ng bato o lupa mula sa gilid ng bundok. Maging alerto sa mga nakakalat na bato sa daan at huwag huminto o pumarada sa ilalim ng bangin lalo na kapag umuulan.',
    },
  },
  {
    id: 'vis-16',
    categories: ['tdc', 'non-prof', 'prof', 'add-code', 'signs'],
    transition: 'B-to-C',
    domain: 'vehicle-safety',
    dpwhCode: 'W5-2',
    lawCitation: 'DPWH Road Signs Manual (W5-2) & Filipino Driver’s Manual',
    ruleOfThumb: {
      en: 'Steep Descent (W5-2) = Shift to a LOWER GEAR BEFORE descending to use engine braking.',
      tl: 'Matarik na Lusong (W5-2) = Mag-kambyo sa MABABANG GEAR BAGO lumusong (engine braking).',
    },
    visualId: 'steep-descent',
    visualCaption: {
      en: 'DPWH Warning Sign W5-2 (Steep Descent Ahead)',
      tl: 'DPWH Warning Sign W5-2 (Matarik na Lusong sa Unahan)',
    },
    prompt: {
      en: 'You approach a long downhill grade marked by this "Steep Descent 10%" warning sign. What is the safest driving technique?',
      tl: 'Papalapit ka sa isang mahaba at matarik na lusong na may senyas na "Steep Descent 10%". Ano ang pinakaligtas na paraan ng pagmamaneho?',
    },
    options: [
      {
        id: 'A',
        en: 'Shift into Neutral to coast downhill and save fuel.',
        tl: 'Ilagay sa Neutral ang kambyo upang magpadulas pababa at makatipid sa gasolina.',
      },
      {
        id: 'B',
        en: 'Stay in top gear (5th/Drive) and ride the foot brake continuously all the way down.',
        tl: 'Manatili sa mataas na gear at tuloy-tuloy na apakan ang preno hanggang makababa.',
      },
      {
        id: 'C',
        en: 'Turn off the ignition while coasting down the slope.',
        tl: 'Patayin ang makina habang bumababa sa matarik na daan.',
      },
      {
        id: 'D',
        en: 'Downshift to a lower gear BEFORE starting the descent so engine braking controls your speed and prevents brake overheating (brake fade).',
        tl: 'Magbaba sa mababang gear (1st/2nd/L) BAGO lumusong upang makatulong ang engine braking at maiwasan ang pag-overheat o pagkawala ng preno (brake fade).',
      },
    ],
    correctOptionId: 'D',
    explanation: {
      en: 'DPWH Sign W5-2 warns of a steep downhill grade. Never coast in Neutral or ride the service brakes continuously, which causes brake overheating and total brake fade—especially in heavy trucks/buses. Downshift to a lower gear beforehand to let engine compression hold your speed.',
      tl: 'Nagbababala ang DPWH Sign W5-2 ng matarik na lusong. Huwag kailanman mag-Neutral o babad sa preno dahil mag-o-overheat ito at mawawalan ng kapit (brake fade). Magbaba agad ng gear bago bumaba upang gamitin ang engine braking.',
    },
  },
  {
    id: 'vis-17',
    categories: ['tdc', 'non-prof', 'prof', 'cde', 'signs'],
    domain: 'signs',
    dpwhCode: 'W7-1',
    lawCitation: 'DPWH Road Signs Manual (W7-1 — Road Works / Men at Work)',
    ruleOfThumb: {
      en: 'Worker with shovel in warning triangle = ROAD WORKS AHEAD (slow down, obey flagmen).',
      tl: 'Taong may pala sa tatsulok = MAY GINAGAWANG KALSADA (magpabagal, sundin ang flagman).',
    },
    visualId: 'road-works',
    visualCaption: {
      en: 'DPWH Warning Sign W7-1 (Road Works Ahead)',
      tl: 'DPWH Warning Sign W7-1 (May Ginagawang Kalsada)',
    },
    prompt: {
      en: 'What does this warning sign mean when placed along a highway or city street?',
      tl: 'Ano ang ibig sabihin ng warning sign na ito kapag nakalagay sa highway o kalsada sa lungsod?',
    },
    options: [
      {
        id: 'A',
        en: 'Public park or playground entrance ahead.',
        tl: 'May pasukan ng pampublikong parke o palaruan sa unahan.',
      },
      {
        id: 'B',
        en: 'Road Works / Men at Work Ahead — slow down, follow temporary lane cones and flagmen, and watch for workers and machinery.',
        tl: 'May Ginagawang Kalsada sa Unahan — magpabagal, sundin ang mga kono at flagman, at mag-ingat sa mga manggagawa at kagamitan.',
      },
      {
        id: 'C',
        en: 'Pedestrian crossing exclusively for construction vehicles.',
        tl: 'Tawiran para lamang sa mga sasakyang pang-konstruksyon.',
      },
      {
        id: 'D',
        en: 'Road is permanently closed to all passenger vehicles.',
        tl: 'Permanenteng sarado ang kalsada sa lahat ng sasakyang pampasahero.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'DPWH Sign W7-1 alerts drivers to active road construction, repair, or utility maintenance ahead. Reduce speed immediately, obey temporary signage and traffic flagmen, expect uneven surfaces, and maintain extra clearance from workers.',
      tl: 'Nagbibigay-babala ang DPWH Sign W7-1 na may ginagawa o inaayos na kalsada sa unahan. Magpabagal agad, sundin ang mga flagman at barikada, at magbigay ng sapat na espasyo para sa kaligtasan ng mga manggagawa.',
    },
  },
  {
    id: 'vis-18',
    categories: ['tdc', 'non-prof', 'prof', 'cde'],
    domain: 'right-of-way',
    lawCitation: 'Filipino Driver’s Manual (Road Courtesy & Processions)',
    ruleOfThumb: {
      en: 'Funeral or religious procession = Never cut through, never honk; wait patiently until it passes.',
      tl: 'Libing o prusisyon = Huwag sumingit at huwag bumusina; maghintay nang may paggalang.',
    },
    prompt: {
      en: 'You encounter a funeral cortege or religious procession slowly crossing or moving along the street. What is the proper and courteous action?',
      tl: 'Nakatagpo ka ng prusisyon o libing na mabagal na dumadaan sa kalsada. Ano ang tama at magalang na gawin ng drayber?',
    },
    options: [
      {
        id: 'A',
        en: 'Sound your horn repeatedly so the marchers move faster to the sidewalk.',
        tl: 'Bumusina nang paulit-ulit upang bilisan ng mga naglalakad ang pagtabi.',
      },
      {
        id: 'B',
        en: 'Weave gently through gaps in the procession to get across the intersection.',
        tl: 'Sumingit sa mga puwang ng prusisyon upang makatawid agad sa interseksyon.',
      },
      {
        id: 'C',
        en: 'Slow down, refrain from blowing your horn, never cut through the procession, and wait patiently or take an alternate route.',
        tl: 'Magpabagal, huwag bumusina, huwag kailanman sumingit sa gitna ng prusisyon, at maghintay nang tahimik o dumaan sa ibang ruta.',
      },
      {
        id: 'D',
        en: 'Flash your high beams continuously to signal that you have the green light.',
        tl: 'Mag-flash nang tuloy-tuloy ng high beam upang ipakitang berde ang iyong ilaw.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Philippine road etiquette and the Filipino Driver’s Manual emphasize patience and respect when meeting a funeral or religious procession. Never cut across a moving procession or blow your horn; yield safely until the group has cleared the roadway or detour calmly.',
      tl: 'Itinuturo sa Filipino Driver’s Manual ang disiplina at paggalang kapag may libing o prusisyon. Huwag kailanman sumingit sa hanay nila o bumusina; maghintay nang mahinahon hanggang makadaan o gumamit ng alternatibong daan.',
    },
  },
  {
    id: 'vis-19',
    categories: ['tdc', 'non-prof', 'prof', 'cde', 'signs'],
    domain: 'laws-fines',
    dpwhCode: 'W6-2',
    lawCitation: 'RA 4136 Sec. 35 & DPWH Sign W6-2 (School Zones)',
    ruleOfThumb: {
      en: 'School Zone = Max 20 km/h + watch for darting kids + never pass a car stopped at a school crosswalk.',
      tl: 'School Zone = Pinakamataas 20 km/h + mag-ingat sa mga bata + bawal mag-overtake sa huminto sa tawiran.',
    },
    visualId: 'school-zone',
    visualCaption: {
      en: 'DPWH Warning Sign W6-2 (School Zone Ahead)',
      tl: 'DPWH Warning Sign W6-2 (School Zone sa Unahan)',
    },
    prompt: {
      en: 'When passing a school zone marked by this sign during school hours, what speed limit and safety rule must you follow?',
      tl: 'Kapag dumadaan sa school zone na may ganitong senyas sa oras ng klase, anong speed limit at patakaran ang dapat mong sundin?',
    },
    options: [
      {
        id: 'A',
        en: 'Do not exceed 20 km/h, stay ready to brake for children darting from between parked cars, and never overtake a vehicle stopped at the crosswalk.',
        tl: 'Huwag lalampas sa 20 km/h, maghandang pumreno para sa mga batang biglang tatawid, at huwag mag-overtake sa sasakyang huminto sa tawiran.',
      },
      {
        id: 'B',
        en: 'Maintain 40 km/h as long as no traffic enforcer is flagging you down.',
        tl: 'Panatilihin ang 40 km/h hangga’t walang enforcer na nagpapahinto sa iyo.',
      },
      {
        id: 'C',
        en: 'Honk loudly in front of the school gate so students wait on the curb.',
        tl: 'Bumusina nang malakas sa tapat ng gate ng paaralan upang maghintay ang mga estudyante.',
      },
      {
        id: 'D',
        en: 'The 20 km/h limit applies only to heavy trucks and public buses.',
        tl: 'Ang 20 km/h speed limit ay para lamang sa mga trak at pampublikong bus.',
      },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'Under RA 4136 Section 35, the statutory maximum speed limit in crowded streets and school zones is 20 km/h for all motor vehicles. Children are unpredictable and may step out suddenly, so cover the brake and never pass another vehicle stopped at a school crosswalk.',
      tl: 'Sa ilalim ng RA 4136 Sec. 35, 20 km/h ang pinakamataas na legal na bilis sa school zone para sa lahat ng sasakyan. Maaaring biglang tumakbo ang mga bata kaya laging maging handang pumreno at huwag mag-overtake sa huminto sa tawiran.',
    },
  },
  {
    id: 'vis-20',
    categories: ['tdc', 'non-prof', 'prof', 'cde', 'signs'],
    domain: 'right-of-way',
    dpwhCode: 'W6-1',
    lawCitation: 'RA 4136 Sec. 42(c) & DPWH Sign W6-1',
    ruleOfThumb: {
      en: 'Car stopped at a crosswalk? STOP too — never overtake it because a hidden pedestrian may be crossing!',
      tl: 'May humintong sasakyan sa pedestrian lane? HUMINTO rin — huwag mag-overtake dahil may tumatawid na tao!',
    },
    visualId: 'pedestrian-crossing',
    visualCaption: {
      en: 'DPWH Warning Sign W6-1 (Pedestrian Crossing Ahead)',
      tl: 'DPWH Warning Sign W6-1 (Tawiran ng Tao sa Unahan)',
    },
    prompt: {
      en: 'You are approaching a marked pedestrian crosswalk (W6-1) and a vehicle in the adjacent lane has stopped before the white zebra stripes. What must you do?',
      tl: 'Papalapit ka sa pedestrian lane (W6-1) at nakita mong huminto ang sasakyan sa katabing linya bago ang puting guhit. Ano ang dapat mong gawin?',
    },
    options: [
      {
        id: 'A',
        en: 'Change lanes and pass the stopped vehicle quickly before the pedestrian reaches your lane.',
        tl: 'Lumipat ng linya at lampasan agad ang humintong sasakyan bago makarating ang tao sa iyong linya.',
      },
      {
        id: 'B',
        en: 'Blow your horn to warn any pedestrian to stop walking.',
        tl: 'Bumusina upang patigilin sa paglalakad ang sinumang tumatawid.',
      },
      {
        id: 'C',
        en: 'Stop directly on top of the white zebra stripes so you can see clearly.',
        tl: 'Huminto mismo sa ibabaw ng puting guhit ng pedestrian lane upang mas makakita.',
      },
      {
        id: 'D',
        en: 'Slow down and come to a full stop before the crosswalk—never overtake a vehicle stopped to yield to pedestrians.',
        tl: 'Magpabagal at ganap na huminto bago ang tawiran—huwag kailanman mag-overtake sa sasakyang huminto upang magpatawid ng tao.',
      },
    ],
    correctOptionId: 'D',
    explanation: {
      en: 'Under RA 4136 Sec. 42(c), pedestrians inside marked crosswalks have absolute right of way. A stopped vehicle in the next lane often blocks your view of a crossing child or senior citizen—overtaking it is one of the deadliest urban driving mistakes.',
      tl: 'Sa ilalim ng RA 4136 Sec. 42(c), may ganap na karapatan sa daan ang mga tumatawid sa pedestrian lane. Maaaring tinatakpan ng humintong sasakyan ang taong tumatawid, kaya mahigpit na bawal itong lampasan.',
    },
  },
  {
    id: 'vis-21',
    categories: ['tdc', 'non-prof', 'prof', 'add-code'],
    transition: 'A-to-B',
    domain: 'vehicle-safety',
    lawCitation: 'Filipino Driver’s Manual (Adverse Weather & Flooded Roads)',
    ruleOfThumb: {
      en: 'Flood crossing: Never exceed half-wheel depth; use steady 1st/Low gear; dry brakes gently after exiting.',
      tl: 'Pagtawid sa baha: Huwag lumusong kung lampas kalahati ng gulong; 1st/Low gear nang banayad; patuyuin ang preno paglabas.',
    },
    prompt: {
      en: 'During heavy monsoon rain, you encounter a flooded road section. What is the safest procedure if you must cross shallow floodwater?',
      tl: 'Sa gitna ng malakas na ulan, may nadaanan kang bahang bahagi ng kalsada. Ano ang pinakaligtas na paraan kung mababaw lamang ang tubig at kailangang tumawid?',
    },
    options: [
      {
        id: 'A',
        en: 'Drive fast at 50 km/h to splash water away from the tires and cross quickly.',
        tl: 'Magpatakbo nang mabilis (50 km/h) upang matalsik ang tubig at makatawid agad.',
      },
      {
        id: 'B',
        en: 'Verify the water is below half-wheel/air-intake height, cross slowly in 1st/Low gear without stopping, and gently test/dry your brakes immediately after exiting.',
        tl: 'Tiyaking mas mababa sa kalahati ng gulong/tambutso ang baha, tumawid nang dahan-dahan sa 1st/Low gear nang hindi tumitigil, at marahang subukan/patuyuin ang preno paglabas.',
      },
      {
        id: 'C',
        en: 'Follow closely behind a large bus so its wake pulls your vehicle forward.',
        tl: 'Tumutok nang malapit sa likod ng malaking bus upang mahila ka ng alon nito.',
      },
      {
        id: 'D',
        en: 'Shift into Neutral midway through the flood if the engine sputters, then restart repeatedly in deep water.',
        tl: 'Mag-Neutral sa gitna ng baha at paulit-ulit na i-start ang makina kung mamamatayan.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Never enter floodwater deeper than half your tire height (or the bottom of your doors/air intake) to avoid engine hydrolock. Cross slowly in low gear at steady RPM so you do not create a bow wave, and lightly pump the brakes once on dry pavement to evaporate moisture from wet brake pads.',
      tl: 'Huwag lumusong sa bahang lampas sa kalahati ng gulong upang hindi mapasukan ng tubig ang makina (hydrolock). Gumamit ng mababang gear at marahang takbo, at bahagyang apakan ang preno paglabas sa baha upang matuyo ang brake pads.',
    },
  },
  {
    id: 'vis-22',
    categories: ['tdc', 'non-prof', 'prof', 'cde'],
    domain: 'laws-fines',
    lawCitation: 'RA 4136 Sec. 49 (Emergency Vehicles & Fire Hoses)',
    ruleOfThumb: {
      en: 'Never drive over an unprotected fire hose without a fire officer’s permission; stay 150m behind fire trucks.',
      tl: 'Bawal sagasaan ang fire hose nang walang pahintulot ng bumbero; dumistansya nang 150m sa rumerespondeng fire truck.',
    },
    prompt: {
      en: 'A fire truck has laid a fire hose across the street while responding to an emergency. When are you allowed to drive over the fire hose?',
      tl: 'Naglatag ng fire hose ang mga bumbero sa gitna ng kalsada dahil may sunog. Kailan ka lamang pinapayagang dumaan sa ibabaw ng fire hose?',
    },
    options: [
      {
        id: 'A',
        en: 'Anytime, as long as you drive slower than 15 km/h.',
        tl: 'Kailanman, basta mas mabagal sa 15 km/h ang iyong takbo.',
      },
      {
        id: 'B',
        en: 'Whenever the hose looks flat and no water appears to be flowing.',
        tl: 'Kapag mukhang impis ang hose at parang walang tubig na dumadaloy.',
      },
      {
        id: 'C',
        en: 'Never — unless explicitly directed or permitted by the fire department officer in command (or over approved hose ramps).',
        tl: 'Hindi kailanman — maliban kung may malinaw na pahintulot o utos mula sa opisyal ng bumbero sa lugar.',
      },
      {
        id: 'D',
        en: 'Only if you are driving a lightweight motorcycle or private sedan.',
        tl: 'Kung magaan na motorsiklo o maliit na kotse lamang ang iyong minamaneho.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      en: 'Driving over a pressurized or unpressurized fire hose can burst the line or cut off life-saving water pressure to firefighters inside a burning building. Under Philippine traffic rules, never drive over a fire hose without direct authorization from the fire officer in charge, and keep at least 150 meters behind responding fire apparatus.',
      tl: 'Ang pagsagasa sa fire hose ay maaaring pumutok dito o pumutol ng daloy ng tubig ng mga bumberong nakikipaglaban sa sunog. Bawal dumaan sa ibabaw nito nang walang utos ng opisyal ng bumbero, at laging dumistansya nang hindi bababa sa 150 metro sa rumerespondeng fire truck.',
    },
  },
  {
    id: 'vis-23',
    categories: ['tdc', 'non-prof', 'prof', 'cde'],
    domain: 'right-of-way',
    lawCitation: 'Filipino Driver’s Manual & MMDA Traffic Signal Rules',
    ruleOfThumb: {
      en: 'Right Turn on Red: Allowed ONLY if NO prohibitory sign is posted AND after a COMPLETE STOP + yielding.',
      tl: 'Pagliko Pakanan sa Pulang Ilaw: Puwede LAMANG kung walang karatulang nagbabawal AT matapos GANAP NA HUMINTO at magbigay-daan.',
    },
    prompt: {
      en: 'Under Philippine traffic regulations, when is making a RIGHT TURN on a steady RED traffic light permitted?',
      tl: 'Sa ilalim ng mga patakarang trapiko sa Pilipinas, kailan pinapayagan ang PAGLIKO PAKANAN kahit PULA ang traffic light?',
    },
    options: [
      {
        id: 'A',
        en: 'Only when there is NO "No Right Turn on Red" sign posted, AND after you first come to a complete stop and yield to all pedestrians and cross traffic.',
        tl: 'Kapag WALANG nakapaskil na "No Right Turn on Red", AT matapos ka munang ganap na huminto at magbigay-daan sa mga tumatawid at sasakyang may green light.',
      },
      {
        id: 'B',
        en: 'Always, without stopping, as long as you turn on your right signal light.',
        tl: 'Laging puwede kahit hindi huminto, basta naka-signal light pakanan.',
      },
      {
        id: 'C',
        en: 'Never under any circumstances anywhere in the Philippines.',
        tl: 'Hindi kailanman pinapayagan sa anumang kalsada sa Pilipinas.',
      },
      {
        id: 'D',
        en: 'Only when you are positioned in the middle lane and no car is to your right.',
        tl: 'Kapag nasa gitnang linya ka at walang sasakyan sa iyong kanan.',
      },
    ],
    correctOptionId: 'A',
    explanation: {
      en: 'Unless a "No Right Turn on Red" or "Turn Right on Green Arrow Only" sign is posted, a driver in the rightmost lane may turn right on a steady red light ONLY after coming to a full stop before the stop line and yielding to pedestrians and cross-street traffic.',
      tl: 'Maliban kung may karatulang "No Right Turn on Red", pinapayagan ang sasakyang nasa pinakakanang linya na lumiko pakanan sa pulang ilaw MATAPOS lamang ang ganap na paghinto at pagbibigay-daan sa lahat ng tumatawid at sasakyang may karapatan sa daan.',
    },
  },
  {
    id: 'vis-24',
    categories: ['tdc', 'non-prof', 'prof', 'cde', 'signs'],
    domain: 'signs',
    lawCitation: 'DPWH Pavement Markings Manual & MMDA Yellow Box Rule',
    ruleOfThumb: {
      en: 'Yellow Box Junction = Do NOT enter unless your exit lane on the far side is completely clear.',
      tl: 'Yellow Box sa Interseksyon = HUWAG PUMASOK kung puno ang lalabasan mo sa kabilang dulo.',
    },
    prompt: {
      en: 'What is the legal rule governing the criss-cross painted "Yellow Box" inside major Philippine intersections?',
      tl: 'Ano ang patakaran ng nakapintang "Yellow Box" sa gitna ng malalaking interseksyon sa Pilipinas?',
    },
    options: [
      {
        id: 'A',
        en: 'It is a designated temporary loading and unloading zone for jeepneys and buses.',
        tl: 'Isa itong nakatalagang babaan at sakayan para sa mga jeepney at bus.',
      },
      {
        id: 'B',
        en: 'You may enter and wait inside the yellow box as long as your traffic light is green.',
        tl: 'Maaaring pumasok at maghintay sa loob ng yellow box basta berde pa ang iyong ilaw.',
      },
      {
        id: 'C',
        en: 'Only motorcycles and bicycles are prohibited from stopping inside the yellow box.',
        tl: 'Mga motorsiklo at bisikleta lamang ang pinagbabawalang huminto sa loob ng yellow box.',
      },
      {
        id: 'D',
        en: 'Keep the intersection open — do NOT enter the yellow box unless your exit lane beyond the box is completely clear so you will not block cross traffic.',
        tl: 'Panatilihing bukas ang interseksyon — HUWAG pumasok sa yellow box kung hindi pa maluwag ang lalabasan mo sa kabilang dulo upang hindi makabara sa trapiko.',
      },
    ],
    correctOptionId: 'D',
    explanation: {
      en: 'Even if your traffic light is green, entering a Yellow Box Junction when traffic ahead is backed up traps your vehicle inside the intersection when the light turns red, causing severe gridlock and incurring a citation for Obstruction of Traffic.',
      tl: 'Kahit berde pa ang traffic light, bawal pumasok sa loob ng Yellow Box kung barado ang kalsada sa unahan. Kung aabutan ka ng pulang ilaw sa loob nito, makakabara ka sa kabilang daloy ng trapiko at maaaring matiketan sa Obstruction of Traffic.',
    },
  },
];
