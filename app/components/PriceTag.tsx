import { formatPrice, salePrice } from "@/lib/format";

// 원가(작게·취소선)와 할인가(크게·강조)를 함께 표시
export default function PriceTag({
  price,
  discountPercent = 0,
  size = "sm",
}: {
  price: number;
  discountPercent?: number;
  size?: "sm" | "lg";
}) {
  const isLarge = size === "lg";

  // 할인 없는 경우: 가격만 표시
  if (!discountPercent) {
    return (
      <div
        className={`font-bold text-stone-900 ${
          isLarge ? "text-3xl" : "text-base"
        }`}
      >
        {formatPrice(price)}
      </div>
    );
  }

  const sale = salePrice(price, discountPercent);

  return (
    <div>
      {/* 할인율 + 원가(취소선, 작게) */}
      <div className="flex items-center gap-1.5">
        <span
          className={`font-bold text-red-600 ${
            isLarge ? "text-lg" : "text-xs"
          }`}
        >
          {discountPercent}%
        </span>
        <span
          className={`text-stone-400 line-through ${
            isLarge ? "text-base" : "text-xs"
          }`}
        >
          {formatPrice(price)}
        </span>
      </div>
      {/* 할인가 (크게, 강조) */}
      <div
        className={`font-bold text-stone-900 ${
          isLarge ? "text-3xl" : "text-lg"
        }`}
      >
        {formatPrice(sale)}
      </div>
    </div>
  );
}
