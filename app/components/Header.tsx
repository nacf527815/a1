import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        {/* 군산원예농협 CI 로고 */}
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="군산원예농협"
            width={72}
            height={48}
            priority
            className="h-11 w-auto object-contain"
          />
          <span className="hidden text-[11px] text-stone-400 sm:inline">
            직거래 쇼핑몰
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
