"use client";

import { useState } from "react";

// 상품 사진을 보여주되, 사진 파일이 없으면 이모지로 자동 대체.
// public/products/{id}.jpg → 없으면 {id}.png → 없으면 이모지 순서로 시도.
export default function ProductImage({
  id,
  emoji,
  name,
  emojiClassName = "text-6xl",
}: {
  id: number;
  emoji: string;
  name: string;
  emojiClassName?: string;
}) {
  const sources = [`/products/${id}.jpg`, `/products/${id}.png`];
  const [stage, setStage] = useState(0);

  if (stage >= sources.length) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-gradient-to-b from-lime-50 to-emerald-50 ${emojiClassName}`}
      >
        {emoji}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={sources[stage]}
      alt={name}
      onError={() => setStage((s) => s + 1)}
      className="h-full w-full object-cover"
    />
  );
}
