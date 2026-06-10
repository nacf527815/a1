export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
      <span className="mb-4 rounded-full bg-brand/10 px-4 py-1.5 text-sm font-semibold text-brand">
        군산원예농협 직거래 쇼핑몰
      </span>

      <h1 className="text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
        신선한 농산물과 가공식품을
        <br />
        <span className="text-brand">산지에서 바로</span> 만나보세요
      </h1>

      <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
        군산원예농협이 엄선한 제철 농산물과 우리 지역 가공식품을
        <br className="hidden sm:block" />
        온라인에서 편리하게 주문하실 수 있습니다.
      </p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <a
          href="/products"
          className="rounded-lg bg-brand px-8 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-brand-dark"
        >
          상품 둘러보기
        </a>
        <a
          href="/login"
          className="rounded-lg border border-stone-300 bg-white px-8 py-3.5 text-base font-semibold text-stone-700 transition hover:bg-stone-100"
        >
          로그인
        </a>
      </div>

      <div className="mt-16 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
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

      <p className="mt-16 text-sm text-stone-400">
        🌱 현재 쇼핑몰을 만들어가는 중입니다 · 1단계 완료
      </p>
    </main>
  );
}
