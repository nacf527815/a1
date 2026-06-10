// 가격을 한국 원화 형식으로 표시 (예: 25000 → "25,000원")
export function formatPrice(won: number): string {
  return won.toLocaleString("ko-KR") + "원";
}
