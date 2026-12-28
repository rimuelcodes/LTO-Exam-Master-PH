import React from 'react';
import type { SignVisualId } from '../types';

export function LtoEmblemSvg({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Institutional Shield */}
      <path
        d="M24 3L6 10V23.5C6 34.4 13.7 42.6 24 45.5C34.3 42.6 42 34.4 42 23.5V10L24 3Z"
        fill="#002046"
        stroke="#FDBE50"
        strokeWidth="2.5"
      />
      {/* Inner Accent Ring */}
      <circle cx="24" cy="23" r="11" stroke="#FDBE50" strokeWidth="2" fill="#1B365D" />
      {/* Steering Wheel / Philippine Sun Motif */}
      <circle cx="24" cy="23" r="3.2" fill="#FDBE50" />
      <path d="M13.5 21.5H34.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M24 26.2V33.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      {/* Top 3 Gold Stars */}
      <circle cx="17" cy="10.5" r="1.3" fill="#FDBE50" />
      <circle cx="24" cy="8.5" r="1.5" fill="#FDBE50" />
      <circle cx="31" cy="10.5" r="1.3" fill="#FDBE50" />
    </svg>
  );
}

interface RoadSignVisualProps {
  visualId: SignVisualId;
  className?: string;
}

export function RoadSignVisual({ visualId, className = 'w-36 h-36' }: RoadSignVisualProps) {
  switch (visualId) {
    case 'no-entry':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No Entry Regulatory Sign R1-1">
          <circle cx="60" cy="60" r="54" fill="#FFFFFF" stroke="#C4C6CF" strokeWidth="2" />
          <circle cx="60" cy="60" r="49" fill="#D31E25" />
          <rect x="20" y="50" width="80" height="20" rx="3" fill="#FFFFFF" />
        </svg>
      );

    case 'stop':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="STOP Regulatory Sign">
          <polygon
            points="38,8 82,8 112,38 112,82 82,112 38,112 8,82 8,38"
            fill="#D31E25"
            stroke="#FFFFFF"
            strokeWidth="4"
          />
          <polygon
            points="40,13 80,13 107,40 107,80 80,107 40,107 13,80 13,40"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <text
            x="60"
            y="69"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="28"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
            letterSpacing="1.5"
          >
            STOP
          </text>
        </svg>
      );

    case 'give-way':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Give Way / Yield Regulatory Sign">
          <polygon
            points="10,16 110,16 60,106"
            fill="#FFFFFF"
            stroke="#D31E25"
            strokeWidth="12"
            strokeLinejoin="round"
          />
          <text
            x="60"
            y="44"
            textAnchor="middle"
            fill="#181C1E"
            fontSize="14"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            GIVE
          </text>
          <text
            x="60"
            y="61"
            textAnchor="middle"
            fill="#181C1E"
            fontSize="14"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            WAY
          </text>
        </svg>
      );

    case 'no-u-turn':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No U-Turn Regulatory Sign">
          <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#D31E25" strokeWidth="10" />
          <path
            d="M74 86V52C74 42 66 34 56 34C46 34 38 42 38 52V72"
            fill="none"
            stroke="#181C1E"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <polygon points="28,67 48,67 38,83" fill="#181C1E" />
          <line x1="25" y1="25" x2="95" y2="95" stroke="#D31E25" strokeWidth="9" strokeLinecap="round" />
        </svg>
      );

    case 'no-overtaking':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No Overtaking Regulatory Sign">
          <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#D31E25" strokeWidth="10" />
          {/* Left Red Car (Overtaking) */}
          <rect x="27" y="54" width="24" height="17" rx="4" fill="#D31E25" />
          <path d="M31 54L34 45H44L47 54Z" fill="#D31E25" />
          <rect x="29" y="71" width="5" height="6" rx="1" fill="#D31E25" />
          <rect x="44" y="71" width="5" height="6" rx="1" fill="#D31E25" />
          {/* Right Black Car */}
          <rect x="65" y="54" width="26" height="17" rx="4" fill="#181C1E" />
          <path d="M69 54L72 45H84L87 54Z" fill="#181C1E" />
          <rect x="68" y="71" width="5" height="6" rx="1" fill="#181C1E" />
          <rect x="83" y="71" width="5" height="6" rx="1" fill="#181C1E" />
          <line x1="25" y1="25" x2="95" y2="95" stroke="#D31E25" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'no-parking':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No Parking Regulatory Sign">
          <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#D31E25" strokeWidth="10" />
          <text
            x="60"
            y="81"
            textAnchor="middle"
            fill="#181C1E"
            fontSize="60"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            P
          </text>
          <line x1="25" y1="25" x2="95" y2="95" stroke="#D31E25" strokeWidth="9" strokeLinecap="round" />
        </svg>
      );

    case 'speed-limit-60':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Speed Limit 60 km/h Sign">
          <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#D31E25" strokeWidth="10" />
          <text
            x="60"
            y="72"
            textAnchor="middle"
            fill="#181C1E"
            fontSize="44"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            60
          </text>
          <text
            x="60"
            y="90"
            textAnchor="middle"
            fill="#44474E"
            fontSize="11"
            fontWeight="700"
            fontFamily="DM Sans, sans-serif"
          >
            km/h
          </text>
        </svg>
      );

    case 'no-motorcycles':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No Motorcycles Regulatory Sign">
          <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#D31E25" strokeWidth="10" />
          {/* Simplified Motorcycle Silhouette */}
          <circle cx="38" cy="74" r="10" fill="none" stroke="#181C1E" strokeWidth="4.5" />
          <circle cx="82" cy="74" r="10" fill="none" stroke="#181C1E" strokeWidth="4.5" />
          <path d="M38 74L52 56H71L82 74" fill="none" stroke="#181C1E" strokeWidth="5" strokeLinejoin="round" />
          <path d="M68 46L76 58" stroke="#181C1E" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="56" cy="41" r="6" fill="#181C1E" />
          <line x1="25" y1="25" x2="95" y2="95" stroke="#D31E25" strokeWidth="8.5" strokeLinecap="round" />
        </svg>
      );

    case 'no-trucks':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No Heavy Trucks Regulatory Sign">
          <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#D31E25" strokeWidth="10" />
          <rect x="27" y="45" width="44" height="27" rx="2" fill="#181C1E" />
          <path d="M73 53H87L93 63V72H73V53Z" fill="#181C1E" />
          <rect x="76" y="56" width="9" height="6" fill="#FFFFFF" />
          <circle cx="40" cy="76" r="6.5" fill="#181C1E" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="81" cy="76" r="6.5" fill="#181C1E" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="25" y1="25" x2="95" y2="95" stroke="#D31E25" strokeWidth="8.5" strokeLinecap="round" />
        </svg>
      );

    case 'pedestrian-crossing':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Pedestrian Crossing Warning Sign">
          <polygon
            points="60,10 112,102 8,102"
            fill="#FDBE50"
            stroke="#D31E25"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="46" r="6" fill="#181C1E" />
          <path d="M60 53L56 71L49 85M58 67L68 85M51 62L60 56L70 63" stroke="#181C1E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="36" y1="92" x2="84" y2="92" stroke="#181C1E" strokeWidth="3.5" strokeDasharray="8 5" />
        </svg>
      );

    case 'slippery-road':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Slippery When Wet Warning Sign">
          <polygon
            points="60,10 112,102 8,102"
            fill="#FDBE50"
            stroke="#D31E25"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          {/* Car */}
          <rect x="44" y="47" width="32" height="14" rx="3" fill="#181C1E" />
          <path d="M49 47L53 38H67L71 47Z" fill="#181C1E" />
          {/* Skid tracks */}
          <path d="M49 65C42 74 56 80 46 91" fill="none" stroke="#181C1E" strokeWidth="4" strokeLinecap="round" />
          <path d="M71 65C64 74 78 80 68 91" fill="none" stroke="#181C1E" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'sharp-curve-right':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Sharp Curve to the Right Warning Sign">
          <polygon
            points="60,10 112,102 8,102"
            fill="#FDBE50"
            stroke="#D31E25"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          <path
            d="M47 90V64C47 56 53 52 62 52H72"
            fill="none"
            stroke="#181C1E"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="68,40 85,52 68,64" fill="#181C1E" />
        </svg>
      );

    case 'railroad-crossing':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Railroad Crossing Warning Sign">
          <circle cx="60" cy="60" r="52" fill="#FDBE50" stroke="#181C1E" strokeWidth="6" />
          <line x1="26" y1="26" x2="94" y2="94" stroke="#181C1E" strokeWidth="8" />
          <line x1="94" y1="26" x2="26" y2="94" stroke="#181C1E" strokeWidth="8" />
          <text x="31" y="68" textAnchor="middle" fill="#181C1E" fontSize="24" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">R</text>
          <text x="89" y="68" textAnchor="middle" fill="#181C1E" fontSize="24" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">R</text>
        </svg>
      );

    case 'school-zone':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="School Zone Warning Sign">
          <polygon
            points="60,10 110,46 95,108 25,108 10,46"
            fill="#FDBE50"
            stroke="#181C1E"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          {/* Child 1 */}
          <circle cx="47" cy="46" r="6" fill="#181C1E" />
          <path d="M47 53V76M47 60L38 68M47 60L57 65M47 76L40 93M47 76L53 93" stroke="#181C1E" strokeWidth="4.5" strokeLinecap="round" />
          {/* Child 2 */}
          <circle cx="72" cy="52" r="5.5" fill="#181C1E" />
          <path d="M72 58V78M72 64L62 66M72 64L81 71M72 78L66 93M72 78L79 93" stroke="#181C1E" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    case 'hospital':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Hospital Informative Sign">
          <rect x="10" y="10" width="100" height="100" rx="12" fill="#004B87" stroke="#FFFFFF" strokeWidth="4" />
          <rect x="15" y="15" width="90" height="90" rx="8" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          <text
            x="60"
            y="84"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="66"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            H
          </text>
        </svg>
      );

    case 'expressway-start':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Expressway Informative Sign">
          <rect x="10" y="10" width="100" height="100" rx="12" fill="#006A4E" stroke="#FFFFFF" strokeWidth="4" />
          <rect x="15" y="15" width="90" height="90" rx="8" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          {/* Dual carriageway perspective */}
          <polygon points="34,92 48,36 56,36 53,92" fill="#FFFFFF" />
          <polygon points="86,92 72,36 64,36 67,92" fill="#FFFFFF" />
          {/* Overpass */}
          <rect x="24" y="48" width="72" height="8" rx="1" fill="#006A4E" />
          <rect x="24" y="50" width="72" height="5" rx="1" fill="#FFFFFF" />
          <rect x="28" y="55" width="6" height="10" fill="#FFFFFF" />
          <rect x="86" y="55" width="6" height="10" fill="#FFFFFF" />
        </svg>
      );

    case 'intersection-4way':
      return (
        <svg viewBox="0 0 260 150" className="w-full max-w-[280px] h-auto" role="img" aria-label="Uncontrolled 4-Way Intersection Right of Way Diagram">
          <rect width="260" height="150" rx="10" fill="#E5E8EB" />
          {/* Asphalt roads */}
          <rect x="0" y="50" width="260" height="50" fill="#3B424C" />
          <rect x="105" y="0" width="50" height="150" fill="#3B424C" />
          {/* Dashed center lines */}
          <line x1="0" y1="75" x2="100" y2="75" stroke="#FDBE50" strokeWidth="2" strokeDasharray="7 5" />
          <line x1="160" y1="75" x2="260" y2="75" stroke="#FDBE50" strokeWidth="2" strokeDasharray="7 5" />
          <line x1="130" y1="0" x2="130" y2="45" stroke="#FDBE50" strokeWidth="2" strokeDasharray="7 5" />
          <line x1="130" y1="105" x2="130" y2="150" stroke="#FDBE50" strokeWidth="2" strokeDasharray="7 5" />
          {/* Vehicle A approaching from left (heading East) */}
          <rect x="44" y="79" width="32" height="16" rx="3" fill="#BA1A1A" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="60" y="90" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">A</text>
          <path d="M80 87H96" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <polygon points="94,83 102,87 94,91" fill="#FFFFFF" />
          {/* Vehicle B approaching from bottom (on A's right, heading North) */}
          <rect x="134" y="108" width="16" height="30" rx="3" fill="#002046" stroke="#FDBE50" strokeWidth="1.5" />
          <text x="142" y="126" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">B</text>
          <path d="M142 104V90" stroke="#FDBE50" strokeWidth="2" strokeLinecap="round" />
          <polygon points="138,92 142,84 146,92" fill="#FDBE50" />
          {/* Labels */}
          <text x="14" y="20" fill="#181C1E" fontSize="9.5" fontWeight="700">UNCONTROLLED 4-WAY</text>
          <text x="14" y="33" fill="#44474E" fontSize="8.5">Car B is on Car A&apos;s RIGHT</text>
        </svg>
      );

    case 'intersection-rotonda':
      return (
        <svg viewBox="0 0 260 150" className="w-full max-w-[280px] h-auto" role="img" aria-label="Rotonda Roundabout Right of Way Diagram">
          <rect width="260" height="150" rx="10" fill="#E5E8EB" />
          {/* Approaches */}
          <rect x="0" y="55" width="260" height="40" fill="#3B424C" />
          <rect x="110" y="0" width="40" height="150" fill="#3B424C" />
          {/* Outer roundabout asphalt */}
          <circle cx="130" cy="75" r="46" fill="#3B424C" />
          {/* Dashed circulation ring */}
          <circle cx="130" cy="75" r="34" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="5 4" />
          {/* Center island */}
          <circle cx="130" cy="75" r="22" fill="#00504E" stroke="#FDBE50" strokeWidth="2" />
          <text x="130" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700">ROTONDA</text>
          {/* Vehicle A already inside rotonda (counter-clockwise in PH) */}
          <rect x="103" y="42" width="24" height="12" rx="3" fill="#002046" stroke="#FDBE50" strokeWidth="1.5" transform="rotate(-35 115 48)" />
          <text x="115" y="51" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800">A</text>
          {/* Vehicle B waiting to enter from left */}
          <rect x="34" y="78" width="26" height="13" rx="3" fill="#BA1A1A" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="47" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800">B</text>
          {/* Yield line */}
          <line x1="78" y1="75" x2="78" y2="95" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="3 3" />
          <text x="12" y="20" fill="#181C1E" fontSize="9" fontWeight="700">A: Inside Rotonda</text>
          <text x="12" y="33" fill="#BA1A1A" fontSize="9" fontWeight="700">B: Entering</text>
        </svg>
      );

    case 'truck-blind-spots':
      return (
        <svg viewBox="0 0 260 150" className="w-full max-w-[280px] h-auto" role="img" aria-label="Heavy Vehicle No-Zone Blind Spots Diagram">
          <rect width="260" height="150" rx="10" fill="#3B424C" />
          {/* Lane dividers */}
          <line x1="0" y1="45" x2="260" y2="45" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="8 6" opacity="0.6" />
          <line x1="0" y1="105" x2="260" y2="105" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="8 6" opacity="0.6" />
          {/* Blind Spot Zones (No-Zones) */}
          {/* Rear No-Zone */}
          <rect x="18" y="55" width="48" height="40" fill="#BA1A1A" opacity="0.45" rx="3" />
          {/* Front No-Zone */}
          <rect x="195" y="55" width="42" height="40" fill="#BA1A1A" opacity="0.45" rx="3" />
          {/* Right-side wide blind spot */}
          <polygon points="105,95 195,95 215,138 75,138" fill="#FDBE50" opacity="0.45" />
          {/* Left-side blind spot */}
          <polygon points="120,55 180,55 170,18 100,18" fill="#FDBE50" opacity="0.4" />
          {/* Heavy Truck */}
          <rect x="70" y="57" width="90" height="36" rx="3" fill="#FFFFFF" stroke="#002046" strokeWidth="2" />
          <rect x="163" y="59" width="28" height="32" rx="4" fill="#002046" />
          <text x="115" y="79" textAnchor="middle" fill="#002046" fontSize="10" fontWeight="800">HEAVY TRUCK</text>
          {/* Labels */}
          <text x="42" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700">NO-ZONE</text>
          <text x="216" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700">FRONT</text>
          <text x="145" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="700">LARGEST BLIND SPOT (RIGHT SIDE)</text>
        </svg>
      );

    case 'double-yellow-line':
      return (
        <svg viewBox="0 0 260 140" className="w-full max-w-[280px] h-auto" role="img" aria-label="Double Solid Yellow Pavement Marking Diagram">
          <rect width="260" height="140" rx="10" fill="#3B424C" />
          {/* Road shoulders */}
          <line x1="0" y1="18" x2="260" y2="18" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="0" y1="122" x2="260" y2="122" stroke="#FFFFFF" strokeWidth="3" />
          {/* Double Solid Yellow Center Lines */}
          <line x1="0" y1="65" x2="260" y2="65" stroke="#FDBE50" strokeWidth="5" />
          <line x1="0" y1="75" x2="260" y2="75" stroke="#FDBE50" strokeWidth="5" />
          {/* Vehicles */}
          <rect x="52" y="88" width="44" height="22" rx="4" fill="#002046" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="165" y="30" width="44" height="22" rx="4" fill="#E5E8EB" stroke="#181C1E" strokeWidth="1.5" />
          <text x="130" y="14" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">DOUBLE SOLID YELLOW LINES</text>
        </svg>
      );

    case 'no-stopping':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No Stopping Anytime Regulatory Sign R5-4">
          <circle cx="60" cy="60" r="52" fill="#004B87" stroke="#D31E25" strokeWidth="10" />
          <line x1="25" y1="25" x2="95" y2="95" stroke="#D31E25" strokeWidth="10" strokeLinecap="round" />
          <line x1="95" y1="25" x2="25" y2="95" stroke="#D31E25" strokeWidth="10" strokeLinecap="round" />
        </svg>
      );

    case 'no-left-turn':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No Left Turn Regulatory Sign R3-13">
          <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#D31E25" strokeWidth="10" />
          <path
            d="M72 88V58C72 50 66 45 58 45H42"
            fill="none"
            stroke="#181C1E"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="46,33 28,45 46,57" fill="#181C1E" />
          <line x1="25" y1="25" x2="95" y2="95" stroke="#D31E25" strokeWidth="9" strokeLinecap="round" />
        </svg>
      );

    case 'no-right-turn':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No Right Turn Regulatory Sign R3-14">
          <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#D31E25" strokeWidth="10" />
          <path
            d="M48 88V58C48 50 54 45 62 45H78"
            fill="none"
            stroke="#181C1E"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="74,33 92,45 74,57" fill="#181C1E" />
          <line x1="25" y1="25" x2="95" y2="95" stroke="#D31E25" strokeWidth="9" strokeLinecap="round" />
        </svg>
      );

    case 'no-blowing-horn':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No Blowing of Horns Regulatory Sign R2-8">
          <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#D31E25" strokeWidth="10" />
          {/* Classic Bugle / Horn Silhouette */}
          <path
            d="M32 62C32 58 36 56 42 56H54L80 42V78L54 64H42C36 64 32 64 32 62Z"
            fill="#181C1E"
          />
          <circle cx="33" cy="60" r="6" fill="#181C1E" />
          <path
            d="M48 64C48 72 56 76 63 72"
            fill="none"
            stroke="#181C1E"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <line x1="25" y1="25" x2="95" y2="95" stroke="#D31E25" strokeWidth="9" strokeLinecap="round" />
        </svg>
      );

    case 'one-way-right':
      return (
        <svg viewBox="0 0 160 90" className="w-full max-w-[190px] h-auto" role="img" aria-label="One Way Street Sign R2-1">
          <rect x="4" y="10" width="152" height="70" rx="8" fill="#181C1E" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="8" y="14" width="144" height="62" rx="5" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <polygon points="22,36 106,36 106,24 140,45 106,66 106,54 22,54" fill="#FFFFFF" />
          <text
            x="68"
            y="49"
            textAnchor="middle"
            fill="#181C1E"
            fontSize="12"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
            letterSpacing="0.8"
          >
            ONE WAY
          </text>
        </svg>
      );

    case 'keep-right':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Keep Right Mandatory Sign R2-3">
          <circle cx="60" cy="60" r="52" fill="#004B87" stroke="#FFFFFF" strokeWidth="4" />
          <circle cx="60" cy="60" r="46" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          <path
            d="M40 36L76 72"
            stroke="#FFFFFF"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <polygon points="84,80 82,56 60,78" fill="#FFFFFF" />
        </svg>
      );

    case 'road-narrows':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Road Narrows Ahead Warning Sign W4-1">
          <polygon
            points="60,10 112,102 8,102"
            fill="#FDBE50"
            stroke="#D31E25"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          <path d="M40 92V72L50 56V40" fill="none" stroke="#181C1E" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M80 92V72L70 56V40" fill="none" stroke="#181C1E" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'two-way-traffic':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Two-Way Traffic Ahead Warning Sign W5-6">
          <polygon
            points="60,10 112,102 8,102"
            fill="#FDBE50"
            stroke="#D31E25"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          {/* Down arrow (left) */}
          <line x1="47" y1="48" x2="47" y2="82" stroke="#181C1E" strokeWidth="6" strokeLinecap="round" />
          <polygon points="38,76 56,76 47,91" fill="#181C1E" />
          {/* Up arrow (right) */}
          <line x1="73" y1="88" x2="73" y2="54" stroke="#181C1E" strokeWidth="6" strokeLinecap="round" />
          <polygon points="64,60 82,60 73,45" fill="#181C1E" />
        </svg>
      );

    case 'winding-road':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Winding Road Ahead Warning Sign W1-5">
          <polygon
            points="60,10 112,102 8,102"
            fill="#FDBE50"
            stroke="#D31E25"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          <path
            d="M52 92C52 80 70 80 70 70C70 60 50 60 50 50C50 44 58 41 62 39"
            fill="none"
            stroke="#181C1E"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <polygon points="55,34 71,36 62,48" fill="#181C1E" />
        </svg>
      );

    case 'falling-rocks':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Falling Rocks Warning Sign W5-4">
          <polygon
            points="60,10 112,102 8,102"
            fill="#FDBE50"
            stroke="#D31E25"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          {/* Cliff face on right */}
          <polygon points="88,92 66,92 72,56 80,46 88,92" fill="#181C1E" />
          {/* Falling rocks */}
          <circle cx="58" cy="56" r="4.5" fill="#181C1E" />
          <polygon points="48,70 56,67 59,75 50,77" fill="#181C1E" />
          <circle cx="42" cy="85" r="5" fill="#181C1E" />
          <circle cx="57" cy="88" r="4" fill="#181C1E" />
        </svg>
      );

    case 'steep-descent':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Steep Descent Ahead Warning Sign W5-2">
          <polygon
            points="60,10 112,102 8,102"
            fill="#FDBE50"
            stroke="#D31E25"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          {/* Slope wedge */}
          <polygon points="30,66 90,92 30,92" fill="#181C1E" />
          {/* Descending car */}
          <g transform="rotate(23 60 64)">
            <rect x="46" y="54" width="24" height="10" rx="2.5" fill="#181C1E" />
            <path d="M50 54L53 47H63L66 54Z" fill="#181C1E" />
            <circle cx="51" cy="65" r="3" fill="#181C1E" />
            <circle cx="65" cy="65" r="3" fill="#181C1E" />
          </g>
          <text x="45" y="88" fill="#FDBE50" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            10%
          </text>
        </svg>
      );

    case 'road-works':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Road Works Ahead Warning Sign W7-1">
          <polygon
            points="60,10 112,102 8,102"
            fill="#FDBE50"
            stroke="#D31E25"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          {/* Worker silhouette with shovel */}
          <circle cx="54" cy="48" r="5.5" fill="#181C1E" />
          <path d="M54 54L48 70L43 88M50 68L59 88M52 58L66 66L74 84" stroke="#181C1E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Dirt pile */}
          <path d="M64 90C68 78 80 78 85 90Z" fill="#181C1E" />
        </svg>
      );

    case 'church-zone':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Church Quiet Zone Informative Sign G4-5">
          <rect x="10" y="10" width="100" height="100" rx="12" fill="#004B87" stroke="#FFFFFF" strokeWidth="4" />
          <rect x="15" y="15" width="90" height="90" rx="8" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Cross */}
          <line x1="60" y1="24" x2="60" y2="42" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="53" y1="31" x2="67" y2="31" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
          {/* Church Facade */}
          <polygon points="60,42 86,62 34,62" fill="#FFFFFF" />
          <rect x="38" y="61" width="44" height="31" fill="#FFFFFF" />
          {/* Arch Door */}
          <path d="M53 92V76C53 71.5 67 71.5 67 76V92Z" fill="#004B87" />
        </svg>
      );

    case 'parking-uphill-curb':
      return (
        <svg viewBox="0 0 260 150" className="w-full max-w-[290px] h-auto" role="img" aria-label="Parking Uphill With a Curb Scenario Diagram">
          <rect width="260" height="150" rx="10" fill="#3B424C" />
          {/* Road center dashed line */}
          <line x1="78" y1="0" x2="78" y2="150" stroke="#FDBE50" strokeWidth="2" strokeDasharray="8 6" opacity="0.7" />
          {/* Right Curb & Sidewalk */}
          <rect x="190" y="0" width="12" height="150" fill="#C4C6CF" />
          <rect x="202" y="0" width="58" height="150" fill="#E5E8EB" />
          <text x="231" y="75" textAnchor="middle" fill="#44474E" fontSize="9.5" fontWeight="800" transform="rotate(90 231 75)">
            CONCRETE CURB
          </text>
          {/* Uphill Grade Indicator */}
          <path d="M24 114L52 46" stroke="#FDBE50" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="44,48 56,36 57,53" fill="#FDBE50" />
          <text x="38" y="132" textAnchor="middle" fill="#FDBE50" fontSize="9.5" fontWeight="800">
            UPHILL ▲
          </text>
          {/* Car Facing Uphill along Right Curb */}
          <rect x="116" y="38" width="48" height="84" rx="10" fill="#002046" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="123" y="52" width="34" height="16" rx="3" fill="#AEC7F7" />
          <rect x="125" y="94" width="30" height="12" rx="2" fill="#87A0CD" />
          <text x="140" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800">FRONT ▲</text>
          {/* Front Wheel Focus Rings */}
          <circle cx="114" cy="56" r="8" fill="#FDBE50" stroke="#181C1E" strokeWidth="1.5" />
          <text x="114" y="59.5" textAnchor="middle" fill="#181C1E" fontSize="10" fontWeight="800">?</text>
          <circle cx="166" cy="56" r="8" fill="#FDBE50" stroke="#181C1E" strokeWidth="1.5" />
          <text x="166" y="59.5" textAnchor="middle" fill="#181C1E" fontSize="10" fontWeight="800">?</text>
          {/* Rear Wheels */}
          <rect x="111" y="96" width="6" height="18" rx="2" fill="#181C1E" stroke="#FFFFFF" strokeWidth="1" />
          <rect x="163" y="96" width="6" height="18" rx="2" fill="#181C1E" stroke="#FFFFFF" strokeWidth="1" />
          <text x="132" y="18" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">
            PARKING UPHILL (WITH CURB)
          </text>
        </svg>
      );

    case 'parking-downhill-curb':
      return (
        <svg viewBox="0 0 260 150" className="w-full max-w-[290px] h-auto" role="img" aria-label="Parking Downhill With a Curb Scenario Diagram">
          <rect width="260" height="150" rx="10" fill="#3B424C" />
          {/* Road center dashed line */}
          <line x1="78" y1="0" x2="78" y2="150" stroke="#FDBE50" strokeWidth="2" strokeDasharray="8 6" opacity="0.7" />
          {/* Right Curb & Sidewalk */}
          <rect x="190" y="0" width="12" height="150" fill="#C4C6CF" />
          <rect x="202" y="0" width="58" height="150" fill="#E5E8EB" />
          <text x="231" y="75" textAnchor="middle" fill="#44474E" fontSize="9.5" fontWeight="800" transform="rotate(90 231 75)">
            CONCRETE CURB
          </text>
          {/* Downhill Grade Indicator */}
          <path d="M24 44L52 110" stroke="#FDBE50" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="43,108 56,120 57,102" fill="#FDBE50" />
          <text x="38" y="138" textAnchor="middle" fill="#FDBE50" fontSize="9" fontWeight="800">
            DOWNHILL ▼
          </text>
          {/* Car Facing Forward Downhill along Right Curb */}
          <rect x="116" y="38" width="48" height="84" rx="10" fill="#002046" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="123" y="52" width="34" height="16" rx="3" fill="#AEC7F7" />
          <rect x="125" y="94" width="30" height="12" rx="2" fill="#87A0CD" />
          <text x="140" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800">FRONT ▲</text>
          {/* Front Wheel Focus Rings */}
          <circle cx="114" cy="56" r="8" fill="#FDBE50" stroke="#181C1E" strokeWidth="1.5" />
          <text x="114" y="59.5" textAnchor="middle" fill="#181C1E" fontSize="10" fontWeight="800">?</text>
          <circle cx="166" cy="56" r="8" fill="#FDBE50" stroke="#181C1E" strokeWidth="1.5" />
          <text x="166" y="59.5" textAnchor="middle" fill="#181C1E" fontSize="10" fontWeight="800">?</text>
          {/* Rear Wheels */}
          <rect x="111" y="96" width="6" height="18" rx="2" fill="#181C1E" stroke="#FFFFFF" strokeWidth="1" />
          <rect x="163" y="96" width="6" height="18" rx="2" fill="#181C1E" stroke="#FFFFFF" strokeWidth="1" />
          <text x="132" y="18" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">
            PARKING DOWNHILL (WITH CURB)
          </text>
        </svg>
      );

    case 'parking-no-curb':
      return (
        <svg viewBox="0 0 260 150" className="w-full max-w-[290px] h-auto" role="img" aria-label="Parking on a Hill Without a Curb Scenario Diagram">
          <rect width="260" height="150" rx="10" fill="#3B424C" />
          <line x1="78" y1="0" x2="78" y2="150" stroke="#FDBE50" strokeWidth="2" strokeDasharray="8 6" opacity="0.7" />
          {/* Soft Grass Shoulder (No Curb) */}
          <line x1="194" y1="0" x2="194" y2="150" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="7 5" />
          <rect x="196" y="0" width="64" height="150" fill="#00504E" opacity="0.75" />
          <text x="228" y="75" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800" transform="rotate(90 228 75)">
            NO CURB / SHOULDER
          </text>
          {/* Hill Slope Indicator */}
          <path d="M24 114L52 46" stroke="#FDBE50" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="44,48 56,36 57,53" fill="#FDBE50" />
          <text x="38" y="132" textAnchor="middle" fill="#FDBE50" fontSize="9" fontWeight="800">
            SLOPE ▲
          </text>
          {/* Car Parked Beside Soft Shoulder */}
          <rect x="116" y="38" width="48" height="84" rx="10" fill="#002046" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="123" y="52" width="34" height="16" rx="3" fill="#AEC7F7" />
          <rect x="125" y="94" width="30" height="12" rx="2" fill="#87A0CD" />
          <text x="140" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800">FRONT ▲</text>
          {/* Front Wheel Focus Rings */}
          <circle cx="114" cy="56" r="8" fill="#FDBE50" stroke="#181C1E" strokeWidth="1.5" />
          <text x="114" y="59.5" textAnchor="middle" fill="#181C1E" fontSize="10" fontWeight="800">?</text>
          <circle cx="166" cy="56" r="8" fill="#FDBE50" stroke="#181C1E" strokeWidth="1.5" />
          <text x="166" y="59.5" textAnchor="middle" fill="#181C1E" fontSize="10" fontWeight="800">?</text>
          {/* Rear Wheels */}
          <rect x="111" y="96" width="6" height="18" rx="2" fill="#181C1E" stroke="#FFFFFF" strokeWidth="1" />
          <rect x="163" y="96" width="6" height="18" rx="2" fill="#181C1E" stroke="#FFFFFF" strokeWidth="1" />
          <text x="132" y="18" textAnchor="middle" fill="#FFFFFF" fontSize="9.2" fontWeight="800">
            HILL PARKING (NO CURB)
          </text>
        </svg>
      );
  }
}
