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
      { id: 'A', en: 'Blow horn twice before passing', tl: 'Bumusina nang dalawang beses' },
      { id: 'B', en: 'No blowing of horns (quiet zone)', tl: 'Bawal bumusina (tahimik na lugar)' },
      { id: 'C', en: 'Air horns banned for trucks only', tl: 'Bawal ang air horn sa trak lamang' },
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
      { id: 'A', en: 'Speed up to clear the area quickly', tl: 'Bilisan upang agad makalampas' },
      { id: 'B', en: 'Use short horn blasts for patients', tl: 'Gumamit ng maiikling busina' },
      { id: 'C', en: 'Slow down, avoid honking, keep driveway clear', tl: 'Magpabagal, huwag bumusina, huwag humarang' },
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
      { id: 'A', en: 'Slow down, avoid honking, yield to pedestrians', tl: 'Magpabagal, huwag bumusina, magbigay-daan' },
      { id: 'B', en: 'Honk continuously to warn churchgoers', tl: 'Tuloy-tuloy na bumusina sa nagsisimba' },
      { id: 'C', en: 'Keep 60 km/h if the lane looks clear', tl: 'Panatilihin ang 60 km/h kung maluwag' },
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
      { id: 'A', en: 'Keep the front wheels straight ahead', tl: 'Panatilihing tuwid ang gulong sa harap' },
      { id: 'B', en: 'Turn front wheels toward the curb (right)', tl: 'Ipaling ang gulong papunta sa bangketa (kanan)' },
      { id: 'C', en: 'Turn front wheels away from the curb (left)', tl: 'Ipaling ang gulong palayo sa bangketa (kaliwa)' },
    ],
    correctOptionId: 'C',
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
      { id: 'A', en: 'Turn wheels away from curb (left), 1st gear', tl: 'Ipaling palayo sa bangketa (kaliwa), 1st gear' },
      { id: 'B', en: 'Turn wheels toward curb (right), Reverse/Park', tl: 'Ipaling papunta sa bangketa (kanan), Reverse/Park' },
      { id: 'C', en: 'Keep wheels straight, handbrake only', tl: 'Panatilihing tuwid ang gulong, handbrake lang' },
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
      { id: 'A', en: 'Turn front wheels left toward the road center', tl: 'Ipaling pakaliwa papunta sa gitna ng daan' },
      { id: 'B', en: 'Keep front wheels straight ahead', tl: 'Panatilihing tuwid paharap ang gulong' },
      { id: 'C', en: 'Turn front wheels right toward the shoulder', tl: 'Ipaling pakanan papunta sa gilid ng daan' },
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
      { id: 'A', en: 'No stopping even briefly to drop off/pick up', tl: 'Bawal huminto kahit saglit na magbaba/magsakay' },
      { id: 'B', en: 'Stopping allowed up to 3 mins with hazards', tl: 'Puwedeng huminto nang 3 minuto kung naka-hazard' },
      { id: 'C', en: 'Applies to private cars only, not PUVs', tl: 'Para sa pribadong sasakyan lamang, hindi PUV' },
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
      { id: 'A', en: 'Go straight to the next legal turn or U-turn', tl: 'Dumiretso sa susunod na legal na likuan' },
      { id: 'B', en: 'Make a U-turn inside the intersection box', tl: 'Mag-U-turn sa mismong gitna ng interseksyon' },
      { id: 'C', en: 'Turn left only if no enforcer is watching', tl: 'Lumiko pakaliwa kung walang enforcer' },
    ],
    correctOptionId: 'A',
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
      { id: 'A', en: 'Right turn allowed on red light only', tl: 'Puwedeng kumanan sa pulang ilaw lamang' },
      { id: 'B', en: 'No Right Turn at this intersection', tl: 'Bawal lumiko pakanan sa interseksyong ito' },
      { id: 'C', en: 'Sharp curve to the right ahead', tl: 'Matalim na kurbada pakanan sa unahan' },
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
      { id: 'A', en: 'Two-way traffic begins ahead', tl: 'Magsisimula ang two-way traffic sa unahan' },
      { id: 'B', en: 'Optional shortcut to the right', tl: 'Opsyonal na daan patungong kanan' },
      { id: 'C', en: 'One-way street to the right only', tl: 'One-way na kalsada pakanan lamang' },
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
      { id: 'A', en: 'Keep right of the island or divider', tl: 'Manatili sa kanan ng island o divider' },
      { id: 'B', en: 'Pull over to the shoulder and stop', tl: 'Tumabi sa gilid at huminto agad' },
      { id: 'C', en: 'Make a sharp right turn ahead', tl: 'Lumiko nang matalim pakanan sa unahan' },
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
      { id: 'A', en: 'Divided highway with extra lanes ahead', tl: 'Malapad na highway na may dagdag na linya' },
      { id: 'B', en: 'Road narrows ahead; slow down, no overtaking', tl: 'Kumikitid ang kalsada; magpabagal, bawal mag-overtake' },
      { id: 'C', en: 'Railroad crossing tracks directly ahead', tl: 'May tawiran ng riles ng tren sa unahan' },
    ],
    correctOptionId: 'B',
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
      { id: 'A', en: 'Passing allowed on both left and right', tl: 'Puwedeng mag-overtake sa kaliwa at kanan' },
      { id: 'B', en: 'Two-way traffic ahead; keep to the right', tl: 'Two-way traffic sa unahan; manatili sa kanan' },
      { id: 'C', en: 'Steep hill up and down ahead', tl: 'Matarik na ahon at lusong sa unahan' },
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
      { id: 'A', en: 'Slippery road due to oil spills ahead', tl: 'Madulas na kalsada dahil sa langis' },
      { id: 'B', en: 'Single mild bend; accelerate smoothly', tl: 'Bahagyang kurbada; dagdagan ang bilis' },
      { id: 'C', en: 'Winding road ahead; slow down, no overtaking', tl: 'Pasikot-sikot na daan; magpabagal, bawal mag-overtake' },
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
      { id: 'A', en: 'Falling rocks; watch debris, do not park', tl: 'Bumabagsak na bato; huwag huminto o pumarada' },
      { id: 'B', en: 'Stop beside the cliff during heavy rain', tl: 'Huminto sa tabi ng bangin kapag umuulan' },
      { id: 'C', en: 'Quarry truck zone; honk continuously', tl: 'Lugar ng trak ng buhangin; bumusina lagi' },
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
      { id: 'A', en: 'Shift into Neutral to coast downhill', tl: 'Ilagay sa Neutral upang magpadulas pababa' },
      { id: 'B', en: 'Stay in top gear and ride the foot brake', tl: 'Manatili sa mataas na gear at babad sa preno' },
      { id: 'C', en: 'Shift to a lower gear before descending', tl: 'Magbaba sa mababang gear bago lumusong' },
    ],
    correctOptionId: 'C',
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
      { id: 'A', en: 'Public park or playground ahead', tl: 'Pampublikong parke o palaruan sa unahan' },
      { id: 'B', en: 'Road works ahead; slow down, obey flagmen', tl: 'May ginagawang kalsada; magpabagal, sundin ang flagman' },
      { id: 'C', en: 'Crossing for construction vehicles only', tl: 'Tawiran ng construction vehicles lamang' },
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
      { id: 'A', en: 'Honk repeatedly so they move faster', tl: 'Bumusina nang paulit-ulit upang tumabi sila' },
      { id: 'B', en: 'Cut gently through gaps in the procession', tl: 'Sumingit sa mga puwang ng prusisyon' },
      { id: 'C', en: 'Slow down, do not honk or cut through', tl: 'Magpabagal, huwag bumusina at huwag sumingit' },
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
      { id: 'A', en: 'Max 20 km/h; never pass stopped cars', tl: 'Max 20 km/h; huwag mag-overtake sa huminto' },
      { id: 'B', en: 'Max 40 km/h if no enforcer is present', tl: 'Max 40 km/h kung walang traffic enforcer' },
      { id: 'C', en: 'Honk loudly in front of the school gate', tl: 'Bumusina nang malakas sa tapat ng paaralan' },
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
      { id: 'A', en: 'Stop before the crosswalk; never overtake', tl: 'Huminto bago ang tawiran; bawal mag-overtake' },
      { id: 'B', en: 'Blow your horn so pedestrians stop walking', tl: 'Bumusina upang patigilin ang mga tumatawid' },
      { id: 'C', en: 'Stop on top of the white zebra stripes', tl: 'Huminto mismo sa ibabaw ng puting guhit' },
    ],
    correctOptionId: 'A',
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
      { id: 'A', en: 'Drive fast at 50 km/h to splash water away', tl: 'Magpatakbo nang 50 km/h upang makatawid agad' },
      { id: 'B', en: 'Go slow in low gear; gently dry brakes after', tl: 'Dahan-dahan sa low gear; patuyuin ang preno paglabas' },
      { id: 'C', en: 'Follow closely behind a large bus', tl: 'Tumutok nang malapit sa likod ng bus' },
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
      { id: 'A', en: 'Anytime if driving slower than 15 km/h', tl: 'Kailanman kung mas mabagal sa 15 km/h' },
      { id: 'B', en: 'Whenever the hose looks flat or empty', tl: 'Kapag mukhang impis o walang tubig ang hose' },
      { id: 'C', en: 'Never, unless permitted by a fire officer', tl: 'Hindi kailanman maliban kung may utos ng bumbero' },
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
      { id: 'A', en: 'Only after a full stop, if no sign forbids it', tl: 'Pagkatapos huminto, kung walang bawal na senyas' },
      { id: 'B', en: 'Always without stopping if signal is on', tl: 'Laging puwede nang hindi humihinto kung naka-signal' },
      { id: 'C', en: 'Never allowed anywhere in the Philippines', tl: 'Hindi kailanman pinapayagan sa Pilipinas' },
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
      { id: 'A', en: 'Loading and unloading zone for jeepneys', tl: 'Babaan at sakayan para sa mga jeepney' },
      { id: 'B', en: 'Do not enter unless your exit lane is clear', tl: 'Huwag pumasok kung hindi maluwag ang labasan' },
      { id: 'C', en: 'No stopping for motorcycles only', tl: 'Bawal huminto para sa motorsiklo lamang' },
    ],
    correctOptionId: 'B',
    explanation: {
      en: 'Even if your traffic light is green, entering a Yellow Box Junction when traffic ahead is backed up traps your vehicle inside the intersection when the light turns red, causing severe gridlock and incurring a citation for Obstruction of Traffic.',
      tl: 'Kahit berde pa ang traffic light, bawal pumasok sa loob ng Yellow Box kung barado ang kalsada sa unahan. Kung aabutan ka ng pulang ilaw sa loob nito, makakabara ka sa kabilang daloy ng trapiko at maaaring matiketan sa Obstruction of Traffic.',
    },
  },
];
