function HeroBackground() {
  // 밭이랑(농작물 고랑)이 지평선으로 모이는 원근 줄무늬 생성
  const VP = { x: 720, y: 420 }; // 소실점
  const horizonY = 436;
  const bottomY = 760;
  const left = -400;
  const right = 1840;
  const n = 20;
  const t = (horizonY - VP.y) / (bottomY - VP.y);

  const xAt = (bottomX: number) => VP.x + t * (bottomX - VP.x);
  const fieldGreens = ["#5aa235", "#4a8c2b"]; // 진하고 생기 있는 초록

  const stripes = [];
  for (let i = 0; i < n; i++) {
    const bx0 = left + ((right - left) * i) / n;
    const bx1 = left + ((right - left) * (i + 1)) / n;
    stripes.push(
      <path
        key={i}
        d={`M${xAt(bx0)},${horizonY} L${xAt(bx1)},${horizonY} L${bx1},${bottomY} L${bx0},${bottomY} Z`}
        fill={fieldGreens[i % 2]}
      />
    );
  }

  // 가로 밭고랑 결 (원근: 가까울수록 간격이 넓어짐)
  const furrows = [];
  for (let k = 1; k <= 7; k++) {
    const y = horizonY + (bottomY - horizonY) * Math.pow(k / 8, 1.8);
    furrows.push(
      <line
        key={`f${k}`}
        x1="0"
        y1={y}
        x2="1440"
        y2={y}
        stroke="#356b1f"
        strokeOpacity="0.22"
        strokeWidth={1 + k * 0.6}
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
          <stop offset="0%" stopColor="#8fc0e6" />
          <stop offset="55%" stopColor="#bfdcd6" />
          <stop offset="100%" stopColor="#d9ebc4" />
        </linearGradient>
        <radialGradient id="sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff2cc" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff2cc" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fieldShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2f6b1c" stopOpacity="0.45" />
          <stop offset="40%" stopColor="#2f6b1c" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* 하늘 */}
      <rect width="1440" height="760" fill="url(#sky)" />

      {/* 따뜻한 아침 햇살 (로고 색감과 어울림) */}
      <circle cx="1130" cy="150" r="230" fill="url(#sun)" />
      <circle cx="1130" cy="150" r="58" fill="#ffd571" />

      {/* 멀리 보이는 잔잔한 언덕 (깊이감) */}
      <path
        d="M0,424 C 280,384 560,412 760,400 C 1000,386 1240,414 1440,396 L1440,470 L0,470 Z"
        fill="#7fb693"
      />
      <path
        d="M0,444 C 320,412 600,438 880,426 C 1120,414 1320,438 1440,428 L1440,470 L0,470 Z"
        fill="#5f9d72"
      />

      {/* 잘 정돈된 밭이랑 (원근) */}
      {stripes}
      {/* 가로 밭고랑 결 */}
      {furrows}
      {/* 밭 위쪽 음영으로 깊이감 */}
      <rect x="0" y={horizonY} width="1440" height="130" fill="url(#fieldShade)" />

      {/* 지평선의 나무 울타리(소실점 가림 + 농장 느낌) */}
      <g fill="#347a2f">
        <ellipse cx="600" cy="434" rx="36" ry="15" />
        <ellipse cx="662" cy="432" rx="32" ry="14" />
        <ellipse cx="722" cy="433" rx="42" ry="16" />
        <ellipse cx="788" cy="432" rx="34" ry="14" />
        <ellipse cx="848" cy="434" rx="32" ry="14" />
      </g>
      <g fill="#2c6a28">
        <rect x="554" y="418" width="8" height="20" />
        <circle cx="558" cy="414" r="17" />
        <rect x="886" y="418" width="8" height="20" />
        <circle cx="890" cy="414" r="17" />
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
        <div className="rounded-3xl bg-white/75 px-8 py-10 shadow-md ring-1 ring-white/70 backdrop-blur-md sm:px-12">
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
