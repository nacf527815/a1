// 가격을 한국 원화 형식으로 표시 (예: 25000 → "25,000원")
export function formatPrice(won: number): string {
  return won.toLocaleString("ko-KR") + "원";
}

// 할인 적용가 계산 (10원 단위 반올림)
export function salePrice(price: number, discountPercent: number): number {
  if (!discountPercent) return price;
  const discounted = price * (1 - discountPercent / 100);
  return Math.round(discounted / 10) * 10;
}
