import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const { login, password } = body;
  
  const token = body["cf-turnstile-response"] || body.token;

  if (!token) {
    return NextResponse.json(
      { error: "Не пройден тест на робота" },
      { status: 400 }
    );
  }

  const verifyRes = await fetch(
    "https://cloudflare.com",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: process.env.TURNSTILE_SECRET_KEY,
        response: token,
      }),
    }
  );

  const verifyData = await verifyRes.json();

  if (!verifyData.success) {
    return NextResponse.json(
      { error: "Проверка капчи не пройдена" },
      { status: 400 }
    );
  }

  return NextResponse.json({ ok: true });
}
