import Link from "next/link";
import Image from "next/image";
import { getSession } from "@/lib/auth";
import LogoutButton from "./LogoutButton";

export default async function Header() {
  const user = await getSession();

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        {/* 군산원예농협 CI 로고 */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="군산원예농협"
            width={72}
            height={48}
            priority
            className="h-11 w-auto object-contain"
          />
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

          {user ? (
            <>
              <Link
                href="/mypage"
                className="rounded-md px-3 py-2 transition hover:bg-stone-100 hover:text-brand-dark"
              >
                <span className="font-semibold text-brand-dark">
                  {user.name}
                </span>
                님
              </Link>
              {user.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="rounded-md px-3 py-2 transition hover:bg-stone-100 hover:text-brand-dark"
                >
                  관리자
                </Link>
              )}
              <LogoutButton />
            </>
          ) : (
            <>
              <Link
                href="/register"
                className="rounded-md px-3 py-2 transition hover:bg-stone-100 hover:text-brand-dark"
              >
                회원가입
              </Link>
              <Link
                href="/login"
                className="ml-1 rounded-md bg-brand px-4 py-2 font-semibold text-white transition hover:bg-brand-dark"
              >
                로그인
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
