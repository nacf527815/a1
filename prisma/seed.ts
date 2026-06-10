import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../app/generated/prisma/client";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

// 농산물 + 가공식품 샘플 상품 (실제 데이터로 나중에 교체)
const products = [
  // ── 농산물 ──
  { name: "군산 햇사과", category: "농산물", price: 25000, unit: "5kg", emoji: "🍎", description: "아침 햇살 머금은 군산 햇사과, 아삭하고 달콤합니다." },
  { name: "나주 신고배", category: "농산물", price: 32000, unit: "5kg", emoji: "🍐", description: "시원하고 과즙 가득한 제철 신고배." },
  { name: "방울토마토", category: "농산물", price: 15000, unit: "2kg", emoji: "🍅", description: "당도 높은 친환경 방울토마토." },
  { name: "햇감자", category: "농산물", price: 13000, unit: "5kg", emoji: "🥔", description: "포슬포슬한 국내산 햇감자." },
  { name: "친환경 상추", category: "농산물", price: 5000, unit: "500g", emoji: "🥬", description: "무농약으로 키운 신선한 상추." },
  { name: "꿀고구마", category: "농산물", price: 18000, unit: "3kg", emoji: "🍠", description: "굽기만 해도 꿀처럼 달콤한 고구마." },
  { name: "햇양파", category: "농산물", price: 9000, unit: "3kg", emoji: "🧅", description: "단맛이 풍부한 국내산 햇양파." },
  { name: "제철 딸기", category: "농산물", price: 13000, unit: "500g", emoji: "🍓", description: "향긋하고 새콤달콤한 제철 딸기." },
  { name: "단호박", category: "농산물", price: 12000, unit: "2개", emoji: "🎃", description: "달고 부드러운 밤단호박." },
  { name: "햇대추", category: "농산물", price: 20000, unit: "1kg", emoji: "🟤", description: "알이 굵고 단단한 가을 햇대추." },

  // ── 가공식품 ──
  { name: "착즙 사과즙", category: "가공식품", price: 28000, unit: "100ml x 30포", emoji: "🧃", description: "군산 사과를 그대로 짜낸 100% 착즙 사과즙." },
  { name: "수제 매실청", category: "가공식품", price: 16000, unit: "1kg", emoji: "🍶", description: "정성껏 담근 새콤달콤 매실청." },
  { name: "태양초 고춧가루", category: "가공식품", price: 22000, unit: "1kg", emoji: "🌶️", description: "햇볕에 말린 국내산 태양초 고춧가루." },
  { name: "생들기름", category: "가공식품", price: 21000, unit: "500ml", emoji: "🫙", description: "갓 짜낸 고소한 국내산 생들기름." },
  { name: "옛날 누룽지", category: "가공식품", price: 11000, unit: "1kg", emoji: "🍘", description: "구수한 가마솥 누룽지." },
  { name: "반건시 곶감", category: "가공식품", price: 35000, unit: "1kg", emoji: "🍂", description: "쫀득하고 달콤한 반건시 곶감." },
  { name: "재래식 된장", category: "가공식품", price: 14000, unit: "1kg", emoji: "🥣", description: "전통 방식으로 숙성한 깊은 맛의 된장." },
  { name: "수제 한과세트", category: "가공식품", price: 23000, unit: "1세트", emoji: "🍪", description: "명절 선물로 좋은 전통 한과 모둠." },
  { name: "자연산 꿀", category: "가공식품", price: 38000, unit: "1.2kg", emoji: "🍯", description: "진하고 향이 좋은 국내산 자연꿀." },
  { name: "유기농 현미", category: "가공식품", price: 27000, unit: "4kg", emoji: "🌾", description: "건강을 생각한 유기농 현미." },
  { name: "군산짬뽕라면", category: "가공식품", price: 9800, unit: "5개입", emoji: "🍜", description: "군산의 맛을 담은 얼큰하고 푸짐한 짬뽕라면." },
];

async function main() {
  // 기존 상품 비우고 다시 채우기 (샘플 재실행 안전)
  await prisma.product.deleteMany();
  // 번호(id) 카운터를 초기화해 재실행해도 항상 1번부터 시작
  await prisma.$executeRawUnsafe(
    `DELETE FROM sqlite_sequence WHERE name = 'Product'`
  );
  // 모든 샘플 상품에 20% 할인 적용 (나중에 상품별로 조절 가능)
  await prisma.product.createMany({
    data: products.map((p) => ({ ...p, discountPercent: 20 })),
  });

  // 관리자 계정 (없으면 생성, 있으면 그대로 둠)
  await prisma.user.upsert({
    where: { email: "admin@gunsan.com" },
    update: {},
    create: {
      email: "admin@gunsan.com",
      name: "관리자",
      password: await bcrypt.hash("admin123", 10),
      role: "ADMIN",
    },
  });

  const count = await prisma.product.count();
  const farm = await prisma.product.count({ where: { category: "농산물" } });
  const food = await prisma.product.count({ where: { category: "가공식품" } });
  console.log(`✅ 샘플 상품 ${count}개 등록 완료 (농산물 ${farm} / 가공식품 ${food})`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
