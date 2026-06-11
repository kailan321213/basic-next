import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  const body = await request.json();
  const email = String(body?.email || "").trim().toLowerCase();

  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { message: "Enter a valid email address." },
      { status: 400 }
    );
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({
      message: `Logged in as ${email}. Add DATABASE_URL in Vercel to store this in Neon.`
    });
  }

  const sql = neon(process.env.DATABASE_URL);

  await sql`
    CREATE TABLE IF NOT EXISTS email_logins (
      id BIGSERIAL PRIMARY KEY,
      email TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    INSERT INTO email_logins (email)
    VALUES (${email})
  `;

  return NextResponse.json({
    message: `Logged in as ${email}.`
  });
}
