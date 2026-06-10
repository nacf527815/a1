"use client";

import { useState } from "react";
import Image from "next/image";
import OrchardBackground from "./components/OrchardBackground";

export default function Home() {
  const [bg, setBg] = useState<"photo" | "drawing">("photo");

  return (
    <main className="flex flex-1 flex-col">
      {/* 히어로 영역 */}
      <section className="relative flex min-h-[78vh] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
        {/* 배경: 사진 또는 그림 */}
        {bg === "photo" ? (
          <Image
            src="/hero.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
          />
        ) : (
          <OrchardBackground />
        )}
        {/* 글자가 또렷하도록 살짝 어둡게 덮는 막 */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/25 via-black/15 to-black/35" />

        {/* 배경 비교 전환 버튼 */}
        <div className="absolute right-4 top-4 z-10 flex rounded-full bg-white/80 p-1 text-sm font-semibold shadow-md ring-1 ring-white/70 backdrop-blur">
          <button
            onClick={() => setBg("photo")}
            className={`rounded-full px-4 py-1.5 transition ${
              bg === "photo"
                ? "bg-brand text-white"
                : "text-stone-600 hover:text-brand-dark"
            }`}
          >
            📷 사진
          </button>
          <button
            onClick={() => setBg("drawing")}
            className={`rounded-full px-4 py-1.5 transition ${
              bg === "drawing"
                ? "bg-brand text-white"
                : "text-stone-600 hover:text-brand-dark"
            }`}
          >
            🎨 그림
          </button>
        </div>

        {/* 글자 가독성을 위한 깔끔한 반투명 패널 */}
        <div className="rounded-3xl bg-white/80 px-8 py-10 shadow-lg ring-1 ring-white/70 backdrop-blur-md sm:px-12">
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
          🌱 배경을 비교해 보세요 · 오른쪽 위 버튼으로 사진 ↔ 그림 전환
        </p>
      </section>
    </main>
  );
}
