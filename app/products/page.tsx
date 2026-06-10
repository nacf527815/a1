import Link from "next/link";
import { prisma } from "@/lib/prisma";
import ProductImage from "@/app/components/ProductImage";
import PriceTag from "@/app/components/PriceTag";

const CATEGORIES = ["전체", "농산물", "가공식품"];

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active = CATEGORIES.includes(category ?? "") ? category! : "전체";

  const products = await prisma.product.findMany({
    where: active === "전체" ? undefined : { category: active },
    orderBy: { id: "asc" },
  });

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
      <h1 className="text-2xl font-bold text-stone-900">상품 둘러보기</h1>
      <p className="mt-1 text-sm text-stone-500">
        군산원예농협이 엄선한 신선한 농산물과 가공식품
      </p>

      {/* 카테고리 탭 */}
      <div className="mt-6 flex gap-2">
        {CATEGORIES.map((c) => {
          const isActive = c === active;
          return (
            <Link
              key={c}
              href={c === "전체" ? "/products" : `/products?category=${c}`}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                isActive
                  ? "bg-brand text-white shadow-sm"
                  : "border border-stone-300 bg-white text-stone-600 hover:bg-stone-100"
              }`}
            >
              {c}
            </Link>
          );
        })}
      </div>

      {/* 상품 그리드 */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <Link
            key={p.id}
            href={`/products/${p.id}`}
            className="group overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="aspect-square overflow-hidden">
              <ProductImage
                id={p.id}
                emoji={p.emoji}
                name={p.name}
                emojiClassName="text-6xl"
              />
            </div>
            <div className="p-3">
              <span className="text-[11px] font-medium text-brand">
                {p.category}
              </span>
              <div className="mt-0.5 truncate font-semibold text-stone-900">
                {p.name}
              </div>
              <div className="text-xs text-stone-400">{p.unit}</div>
              <div className="mt-1.5">
                <PriceTag
                  price={p.price}
                  discountPercent={p.discountPercent}
                  size="sm"
                />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-stone-400">
        총 {products.length}개 상품 · 🌱 이미지는 추후 실제 사진으로 교체됩니다
      </p>
    </main>
  );
}
