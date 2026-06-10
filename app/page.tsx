function HeroBackground() {
  // 밭이랑(농작물 고랑)이 지평선으로 모이는 원근 줄무늬 생성
  const VP = { x: 720, y: 425 }; // 소실점
  const horizonY = 440;
  const bottomY = 760;
  const left = -400;
  const right = 1840;
  const n = 18;
  const t = (horizonY - VP.y) / (bottomY - VP.y);

  const xAt = (bottomX: number) => VP.x + t * (bottomX - VP.x);
  const fieldGreens = ["#7cbf4e", "#6aad3c"];

  const stripes = [];
  for (let i = 0; i < n; i++) {
    const bx0 = left + ((right - left) * i) / n;
    const bx1 = left + ((right - left) * (i + 1)) / n;
    const tx0 = xAt(bx0);
    const tx1 = xAt(bx1);
    stripes.push(
      <path
        key={i}
        d={`M${tx0},${horizonY} L${tx1},${horizonY} L${bx1},${bottomY} L${bx0},${bottomY} Z`}
        fill={fieldGreens[i % 2]}
      />
    );
  }

  return (
    <svg
      className="absolute inset-0 -z-10 h-full w-full"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d6ebf7" />
          <stop offset="60%" stopColor="#eaf5ef" />
          <stop offset="100%" stopColor="#f2f8ea" />
        </linearGradient>
        <radialGradient id="sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef9e0" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#fef9e0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fieldShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5a9a32" stopOpacity="0.35" />
          <stop offset="35%" stopColor="#5a9a32" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* 하늘 */}
      <rect width="1440" height="760" fill="url(#sky)" />

      {/* 부드러운 아침 햇살 */}
      <circle cx="1120" cy="150" r="200" fill="url(#sun)" />
      <circle cx="1120" cy="150" r="54" fill="#fde9a8" />

      {/* 멀리 보이는 잔잔한 언덕 (깊이감·차분함) */}
      <path
        d="M0,430 C 280,392 560,418 760,406 C 1000,392 1240,420 1440,402 L1440,470 L0,470 Z"
        fill="#bcdcc6"
      />
      <path
        d="M0,448 C 320,418 600,442 880,430 C 1120,420 1320,442 1440,432 L1440,470 L0,470 Z"
        fill="#a7d0b3"
      />

      {/* 잘 정돈된 밭이랑 (원근) */}
      {stripes}
      {/* 밭 위쪽에 옅은 음영으로 자연스러운 깊이 */}
      <rect x="0" y={horizonY} width="1440" height="120" fill="url(#fieldShade)" />

      {/* 지평선의 나무 울타리(소실점 가림 + 농장 느낌) */}
      <g fill="#4f9d4a">
        <ellipse cx="600" cy="438" rx="34" ry="14" />
        <ellipse cx="660" cy="436" rx="30" ry="13" />
        <ellipse cx="720" cy="437" rx="40" ry="15" />
        <ellipse cx="785" cy="436" rx="32" ry="13" />
        <ellipse cx="845" cy="438" rx="30" ry="13" />
      </g>
      <g fill="#3f8a3b">
        <rect x="556" y="424" width="7" height="18" />
        <circle cx="559" cy="420" r="15" />
        <rect x="884" y="424" width="7" height="18" />
        <circle cx="887" cy="420" r="15" />
      </g>
    </svg>
  );
}

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      {/* 히어로 영역 (그림 배경) */}
      <section className="relative flex min-h-[78vh] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
        <HeroBackground />

        {/* 글자 가독성을 위한 깔끔한 반투명 패널 */}
        <div className="rounded-3xl bg-white/65 px-8 py-10 shadow-sm ring-1 ring-white/60 backdrop-blur-md sm:px-12">
          <span className="mb-4 inline-block rounded-full bg-brand/10 px-4 py-1.5 text-sm font-semibold text-brand-dark">
            군산원예농협 직거래 쇼핑몰
          </span>

          <h1 className="text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
            신선한 농산물과 가공식품을
            <br />
            <span className="text-brand-dark">산지에서 바로</span> 만나보세요
          </h1>

          <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-stone-700">
            군산원예농협이 믿고 가꾼 제철 농산물과 우리 지역 가공식품을
            <br className="hidden sm:block" />
            산지에서 신선하게, 식탁까지 정직하게 배송합니다.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="/products"
              className="rounded-lg bg-brand px-8 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-brand-dark"
            >
              상품 둘러보기
            </a>
            <a
              href="/login"
              className="rounded-lg border border-stone-300 bg-white px-8 py-3.5 text-base font-semibold text-stone-700 shadow-sm transition hover:bg-stone-100"
            >
              로그인
            </a>
          </div>
        </div>
      </section>

      {/* 신뢰 메시지 카드 */}
      <section className="px-6 pb-20 pt-14">
        <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: "🌱", title: "산지 직거래", desc: "농협이 직접 검수한 신선 농산물" },
            { icon: "🤝", title: "믿을 수 있는 품질", desc: "농협이 보증하는 정직한 먹거리" },
            { icon: "🚚", title: "신선 배송", desc: "수확 후 신속하고 안전하게" },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-stone-200 bg-white p-6 text-left shadow-sm"
            >
              <div className="text-3xl">{f.icon}</div>
              <div className="mt-3 font-semibold text-stone-900">{f.title}</div>
              <div className="mt-1 text-sm text-stone-500">{f.desc}</div>
            </div>
          ))}
        </div>

        <p className="mt-14 text-center text-sm text-stone-400">
          🌱 현재 쇼핑몰을 만들어가는 중입니다 · 1단계 완료
        </p>
      </section>
    </main>
  );
}
