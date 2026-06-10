import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ProductImage from "@/app/components/ProductImage";
import PriceTag from "@/app/components/PriceTag";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const productId = Number(id);
  if (!Number.isInteger(productId)) notFound();

  const product = await prisma.product.findUnique({
    where: { id: productId },
  });
  if (!product) notFound();

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10">
      <Link
        href="/products"
        className="text-sm text-stone-500 hover:text-brand-dark"
      >
        ← 상품 목록으로
      </Link>

      <div className="mt-4 grid gap-8 sm:grid-cols-2">
        {/* 대표 이미지 (사진 없으면 이모지) */}
        <div className="aspect-square overflow-hidden rounded-2xl border border-stone-200">
          <ProductImage
            id={product.id}
            emoji={product.emoji}
            name={product.name}
            emojiClassName="text-[120px]"
          />
        </div>

        {/* 상품 정보 */}
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-brand">
            {product.category}
          </span>
          <h1 className="mt-1 text-3xl font-bold text-stone-900">
            {product.name}
          </h1>
          <div className="mt-1 text-stone-400">{product.unit}</div>

          <div className="mt-5">
            <PriceTag
              price={product.price}
              discountPercent={product.discountPercent}
              size="lg"
            />
          </div>

          <p className="mt-5 leading-relaxed text-stone-600">
            {product.description}
          </p>

          <div className="mt-2 text-sm text-stone-400">
            재고: {product.stock}개
          </div>

          <div className="mt-8 flex gap-3">
            <button
              className="flex-1 rounded-lg bg-brand px-6 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-brand-dark"
              disabled
            >
              장바구니 담기
            </button>
            <button
              className="flex-1 rounded-lg border border-stone-300 bg-white px-6 py-3.5 text-base font-semibold text-stone-700 transition hover:bg-stone-100"
              disabled
            >
              바로 구매
            </button>
          </div>
          <p className="mt-3 text-xs text-stone-400">
            🌱 장바구니·구매 기능은 다음 단계에서 연결됩니다
          </p>
        </div>
      </div>
    </main>
  );
}
