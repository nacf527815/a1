import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        {/* 로고 (CI) 영역 — 실제 CI 파일을 받으면 이 자리에 교체 */}
        <Link href="/" className="flex items-center gap-2.5">
          {/* TODO: public/logo.png(또는 logo.svg) 받으면 아래 임시 마크를 <Image>로 교체 */}
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-lg text-white">
            🌱
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-bold text-brand-dark">
              군산원예농협
            </span>
            <span className="mt-0.5 text-[11px] text-stone-400">
              직거래 쇼핑몰
            </span>
          </span>
        </Link>

        {/* 메뉴 */}
        <nav className="flex items-center gap-1 text-sm font-medium text-stone-600">
          <Link
            href="/products"
            className="rounded-md px-3 py-2 transition hover:bg-stone-100 hover:text-brand-dark"
          >
            상품
          </Link>
          <Link
            href="/cart"
            className="rounded-md px-3 py-2 transition hover:bg-stone-100 hover:text-brand-dark"
          >
            장바구니
          </Link>
          <Link
            href="/login"
            className="ml-1 rounded-md bg-brand px-4 py-2 font-semibold text-white transition hover:bg-brand-dark"
          >
            로그인
          </Link>
        </nav>
      </div>
    </header>
  );
}
