import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, createSession } from "@/lib/auth";

export async function POST(req: Request) {
  const { email, password, name } = await req.json();

  // 입력 검증
  if (!email || !password || !name) {
    return NextResponse.json(
      { error: "이메일, 비밀번호, 이름을 모두 입력해 주세요." },
      { status: 400 }
    );
  }
  if (typeof password !== "string" || password.length < 6) {
    return NextResponse.json(
      { error: "비밀번호는 6자 이상이어야 합니다." },
      { status: 400 }
    );
  }

  // 이메일 중복 확인
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json(
      { error: "이미 가입된 이메일입니다." },
      { status: 409 }
    );
  }

  // 회원 생성 (비밀번호 암호화 저장)
  const user = await prisma.user.create({
    data: {
      email,
      name,
      password: await hashPassword(password),
      role: "USER",
    },
  });

  // 가입과 동시에 로그인
  await createSession({
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  });

  return NextResponse.json({ ok: true });
}
