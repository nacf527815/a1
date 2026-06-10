function HeroBackground() {
  return (
    <svg
      className="absolute inset-0 -z-10 h-full w-full"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cfe8fb" />
          <stop offset="55%" stopColor="#e6f4ec" />
          <stop offset="100%" stopColor="#eef9e7" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 하늘 */}
      <rect width="1440" height="760" fill="url(#sky)" />

      {/* 해 */}
      <circle cx="1170" cy="170" r="130" fill="url(#sunGlow)" />
      <circle cx="1170" cy="170" r="62" fill="#fcd34d" />

      {/* 구름 */}
      <g fill="#ffffff" opacity="0.85">
        <ellipse cx="290" cy="150" rx="70" ry="26" />
        <ellipse cx="350" cy="135" rx="55" ry="24" />
        <ellipse cx="930" cy="110" rx="60" ry="22" />
        <ellipse cx="980" cy="98" rx="44" ry="20" />
      </g>

      {/* 뒤쪽 언덕 */}
      <path
        d="M0,520 C 300,440 600,560 840,500 C 1080,450 1280,545 1440,500 L1440,760 L0,760 Z"
        fill="#cde6b0"
      />
      {/* 중간 언덕 */}
      <path
        d="M0,610 C 360,545 720,650 1080,595 C 1260,568 1380,615 1440,600 L1440,760 L0,760 Z"
        fill="#9fd36f"
      />
      {/* 나무 몇 그루 */}
      <g>
        <rect x="232" y="556" width="9" height="26" fill="#7a4a23" />
        <circle cx="236" cy="548" r="24" fill="#6cae3e" />
        <rect x="1042" y="600" width="8" height="22" fill="#7a4a23" />
        <circle cx="1046" cy="594" r="20" fill="#6cae3e" />
      </g>
      {/* 앞쪽 언덕 */}
      <path
        d="M0,690 C 400,635 800,720 1200,672 C 1320,657 1400,688 1440,680 L1440,760 L0,760 Z"
        fill="#6cae3e"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      {/* 히어로 영역 (그림 배경) */}
      <section className="relative flex flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
        <HeroBackground />

        <span className="mb-4 rounded-full bg-white/80 px-4 py-1.5 text-sm font-semibold text-brand shadow-sm backdrop-blur">
          군산원예농협 직거래 쇼핑몰
        </span>

        <h1 className="text-4xl font-bold tracking-tight text-stone-900 drop-shadow-sm sm:text-5xl">
          신선한 농산물과 가공식품을
          <br />
          <span className="text-brand-dark">산지에서 바로</span> 만나보세요
        </h1>

        <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-stone-700">
          군산원예농협이 엄선한 제철 농산물과 우리 지역 가공식품을
          <br className="hidden sm:block" />
          온라인에서 편리하게 주문하실 수 있습니다.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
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
      </section>

      {/* 특징 카드 */}
      <section className="px-6 pb-20 pt-14">
        <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: "🥬", title: "신선 농산물", desc: "산지 직송 제철 채소·과일" },
            { icon: "🍯", title: "가공식품", desc: "우리 지역 특산 가공품" },
            { icon: "🚚", title: "빠른 배송", desc: "안전하고 신속한 배송" },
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
