import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

export default async function MyPage() {
  const user = await getSession();
  if (!user) redirect("/login");

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-12">
      <h1 className="text-2xl font-bold text-stone-900">마이페이지</h1>

      <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-2xl">
            🧑‍🌾
          </div>
          <div>
            <div className="text-lg font-bold text-stone-900">
              {user.name}님
            </div>
            <div className="text-sm text-stone-500">{user.email}</div>
          </div>
        </div>

        <dl className="mt-6 divide-y divide-stone-100 text-sm">
          <div className="flex justify-between py-3">
            <dt className="text-stone-500">회원 등급</dt>
            <dd className="font-medium text-stone-800">
              {user.role === "ADMIN" ? "관리자" : "일반 회원"}
            </dd>
          </div>
          <div className="flex justify-between py-3">
            <dt className="text-stone-500">이메일</dt>
            <dd className="font-medium text-stone-800">{user.email}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-stone-900">주문 내역</h2>
        <p className="mt-2 text-sm text-stone-400">
          🌱 주문 기능은 다음 단계(장바구니·결제)에서 연결됩니다.
        </p>
      </div>
    </main>
  );
}
