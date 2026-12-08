import React from 'react';

// Geometric 45°/90° tech-line traces across a 1440×900 viewport
const TRACES = [
  {
    id: 't1',
    d: 'M -40 130 H 210 L 270 190 H 540 L 600 130 H 880 L 950 200 H 1240 L 1300 140 H 1480',
    grad: 'url(#techGradTeal)',
    dur: '14s',
    delay: '-1.5s',
    reverse: false,
  },
  {
    id: 't2',
    d: 'M -40 270 H 150 L 210 330 H 460 L 530 260 H 780 L 840 320 H 1120 L 1190 250 H 1480',
    grad: 'url(#techGradCyan)',
    dur: '17s',
    delay: '-4.2s',
    reverse: true,
  },
  {
    id: 't3',
    d: 'M -40 460 H 280 L 340 400 H 630 L 690 460 H 980 L 1050 390 H 1320 L 1380 450 H 1480',
    grad: 'url(#techGradTeal)',
    dur: '15s',
    delay: '-6.0s',
    reverse: false,
  },
  {
    id: 't4',
    d: 'M -40 620 H 190 L 250 680 H 520 L 590 610 H 890 L 950 670 H 1210 L 1270 610 H 1480',
    grad: 'url(#techGradAmber)',
    dur: '18.5s',
    delay: '-2.8s',
    reverse: true,
  },
  {
    id: 't5',
    d: 'M -40 780 H 330 L 390 720 H 710 L 770 780 H 1090 L 1160 710 H 1480',
    grad: 'url(#techGradCyan)',
    dur: '16s',
    delay: '-7.4s',
    reverse: false,
  },
  // Vertical & diagonal backbone buses
  {
    id: 'v1',
    d: 'M 210 -30 V 130 L 270 190 V 330 L 210 390 V 620 L 250 680 V 930',
    grad: 'url(#techGradCyan)',
    dur: '16.5s',
    delay: '-3.1s',
    reverse: false,
  },
  {
    id: 'v2',
    d: 'M 600 -30 V 130 L 530 260 V 400 L 590 460 V 610 L 520 680 V 930',
    grad: 'url(#techGradTeal)',
    dur: '14.5s',
    delay: '-5.5s',
    reverse: true,
  },
  {
    id: 'v3',
    d: 'M 950 -30 V 200 L 890 260 V 460 L 950 520 V 670 L 890 730 V 930',
    grad: 'url(#techGradTeal)',
    dur: '15.5s',
    delay: '-1.9s',
    reverse: false,
  },
  {
    id: 'v4',
    d: 'M 1240 -30 V 200 L 1190 250 V 450 L 1270 530 V 610 L 1210 670 V 930',
    grad: 'url(#techGradAmber)',
    dur: '18s',
    delay: '-6.7s',
    reverse: true,
  },
];

// Circuit junction pads at key bends
const NODES = [
  [210, 130, 0],
  [270, 190, 1.2],
  [600, 130, 2.4],
  [950, 200, 0.8],
  [1240, 200, 1.8],
  [210, 330, 2.9],
  [530, 260, 0.4],
  [840, 320, 1.6],
  [1190, 250, 2.1],
  [340, 400, 1.0],
  [690, 460, 2.6],
  [1050, 390, 0.6],
  [250, 680, 1.5],
  [590, 610, 2.2],
  [950, 670, 0.9],
  [1270, 610, 1.9],
  [390, 720, 2.8],
  [770, 780, 1.1],
  [1160, 710, 0.3],
];

export default function TechCircuitBg() {
  return (
    <div
      aria-hidden="true"
      className="tech-canvas fixed inset-0 -z-10 pointer-events-none no-print"
    >
      {/* Subtle tonal wash so frosted glass surfaces retain warm depth */}
      <div className="tech-wash absolute inset-0" />

      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="techGradTeal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0EA5A4" stopOpacity="0" />
            <stop offset="50%" stopColor="#14B8A6" stopOpacity="1" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="techGradCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="50%" stopColor="#06B6D4" stopOpacity="1" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="techGradAmber" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0" />
            <stop offset="50%" stopColor="#F97316" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Static hairline geometric circuit traces */}
        <g strokeLinecap="round" strokeLinejoin="round">
          {TRACES.map((trace) => (
            <path
              key={`${trace.id}-base`}
              d={trace.d}
              className="tech-trace-base"
              strokeWidth="0.9"
            />
          ))}
        </g>

        {/* Flowing luminous current pulses (dual halo + core, zero expensive SVG blur) */}
        <g strokeLinecap="round" strokeLinejoin="round">
          {TRACES.map((trace) => {
            const animStyle = {
              animationDuration: trace.dur,
              animationDelay: trace.delay,
            };
            const dirClass = trace.reverse ? 'tech-flow-rev' : 'tech-flow';

            return (
              <React.Fragment key={`${trace.id}-pulse`}>
                <path
                  d={trace.d}
                  pathLength="100"
                  stroke={trace.grad}
                  strokeWidth="3.2"
                  strokeDasharray="11 89"
                  className={`tech-pulse-glow ${dirClass}`}
                  style={animStyle}
                />
                <path
                  d={trace.d}
                  pathLength="100"
                  stroke={trace.grad}
                  strokeWidth="1.15"
                  strokeDasharray="9 91"
                  className={`tech-pulse-core ${dirClass}`}
                  style={animStyle}
                />
              </React.Fragment>
            );
          })}
        </g>

        {/* Circuit junction nodes */}
        <g>
          {NODES.map(([cx, cy, delay], idx) => (
            <g key={idx}>
              <circle
                cx={cx}
                cy={cy}
                r="4.5"
                className="tech-node-ring"
                style={{ animationDelay: `${delay}s` }}
              />
              <circle cx={cx} cy={cy} r="1.8" className="tech-node-dot" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
