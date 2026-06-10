// 과수원 그림 배경 (사과나무가 줄지어 선 풍경)
function Tree({ cx, baseY, s }: { cx: number; baseY: number; s: number }) {
  // 잎 안에 들어갈 사과 위치(고정값 → 서버/클라이언트 렌더 일치)
  const apples = [
    [-12, -6],
    [10, -12],
    [0, 4],
    [-7, 10],
    [14, 2],
    [-16, -2],
  ];
  return (
    <g>
      <rect
        x={cx - 3 * s}
        y={baseY - 30 * s}
        width={6 * s}
        height={30 * s}
        rx={2 * s}
        fill="#7a4a23"
      />
      <circle cx={cx} cy={baseY - 52 * s} r={30 * s} fill="#4f9d3f" />
      <circle cx={cx - 14 * s} cy={baseY - 44 * s} r={20 * s} fill="#5aab48" />
      <circle cx={cx + 14 * s} cy={baseY - 44 * s} r={20 * s} fill="#458a37" />
      {apples.map(([dx, dy], i) => (
        <circle
          key={i}
          cx={cx + dx * s}
          cy={baseY - 50 * s + dy * s}
          r={3.4 * s}
          fill="#e23b2e"
        />
      ))}
    </g>
  );
}

export default function OrchardBackground() {
  const horizonY = 300;
  const bottomY = 760;

  // 원근으로 줄지어 선 나무들 생성 (멀리→가까이)
  const trees: { cx: number; baseY: number; s: number }[] = [];
  const rows = 6;
  for (let i = 0; i <= rows; i++) {
    const frac = i / rows;
    const y = horizonY + (bottomY - horizonY) * Math.pow(frac, 1.45);
    const s = 0.22 + frac * 0.95;
    const off1 = 130 + frac * 560;
    const off2 = off1 + 210 + frac * 300;
    trees.push({ cx: 720 - off1, baseY: y, s });
    trees.push({ cx: 720 + off1, baseY: y, s });
    trees.push({ cx: 720 - off2, baseY: y, s });
    trees.push({ cx: 720 + off2, baseY: y, s });
  }

  return (
    <svg
      className="absolute inset-0 -z-20 h-full w-full"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="oSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7bb6e6" />
          <stop offset="60%" stopColor="#aed4ea" />
          <stop offset="100%" stopColor="#dcecd2" />
        </linearGradient>
        <radialGradient id="oSun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff4cf" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff4cf" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="oGrass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9ec96b" />
          <stop offset="100%" stopColor="#6fa83f" />
        </linearGradient>
      </defs>

      {/* 하늘 */}
      <rect width="1440" height="760" fill="url(#oSky)" />

      {/* 해 */}
      <circle cx="1160" cy="135" r="210" fill="url(#oSun)" />
      <circle cx="1160" cy="135" r="56" fill="#ffd968" />

      {/* 구름 */}
      <g fill="#ffffff" opacity="0.85">
        <ellipse cx="300" cy="120" rx="64" ry="22" />
        <ellipse cx="360" cy="108" rx="48" ry="20" />
        <ellipse cx="930" cy="90" rx="52" ry="18" />
      </g>

      {/* 멀리 보이는 산 */}
      <path
        d="M0,300 L150,210 L300,288 L470,180 L640,290 L820,200 L1010,294 L1200,205 L1440,300 Z"
        fill="#86b59a"
      />
      <path
        d="M0,310 L220,250 L430,300 L650,240 L880,304 L1120,250 L1440,306 L1440,330 L0,330 Z"
        fill="#6ea07f"
      />

      {/* 잔디밭 */}
      <rect x="0" y={horizonY} width="1440" height={bottomY - horizonY} fill="url(#oGrass)" />

      {/* 가운데 흙길 (원근) */}
      <path
        d="M715,300 L725,300 L900,760 L540,760 Z"
        fill="#cdbb8e"
        opacity="0.9"
      />

      {/* 사과나무들 */}
      {trees.map((t, i) => (
        <Tree key={i} cx={t.cx} baseY={t.baseY} s={t.s} />
      ))}
    </svg>
  );
}
