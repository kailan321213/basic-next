import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";

function hasDatabase() {
  return Boolean(process.env.DATABASE_URL);
}

function normalizeScore(entry) {
  const score = Number(entry?.score);
  return {
    id: String(entry?.id || ""),
    initials: String(entry?.initials || "AAA").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 3) || "AAA",
    score: Number.isFinite(score) ? Math.max(0, Math.round(score)) : 0,
    result: String(entry?.result || "Route Run").slice(0, 80),
    date: entry?.date ? String(entry.date) : entry?.created_at ? String(entry.created_at) : new Date().toISOString()
  };
}

async function ensureTable(sql) {
  await sql`
    CREATE TABLE IF NOT EXISTS crystal_surfboard_high_scores (
      id TEXT PRIMARY KEY,
      initials TEXT NOT NULL,
      score INTEGER NOT NULL,
      result TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL
    )
  `;
}

export async function GET() {
  if (!hasDatabase()) {
    return NextResponse.json({ scores: [] });
  }

  const sql = neon(process.env.DATABASE_URL);
  await ensureTable(sql);

  const rows = await sql`
    SELECT id, initials, score, result, created_at
    FROM crystal_surfboard_high_scores
    ORDER BY score DESC, created_at ASC
    LIMIT 8
  `;

  return NextResponse.json({
    scores: rows.map(normalizeScore)
  });
}

export async function POST(request) {
  if (!hasDatabase()) {
    return NextResponse.json(
      { message: "DATABASE_URL is not configured." },
      { status: 503 }
    );
  }

  const body = await request.json();
  const scores = Array.isArray(body?.scores) ? body.scores.map(normalizeScore) : [];

  const sql = neon(process.env.DATABASE_URL);
  await ensureTable(sql);
  await sql`DELETE FROM crystal_surfboard_high_scores`;

  for (const entry of scores.slice(0, 8)) {
    await sql`
      INSERT INTO crystal_surfboard_high_scores (id, initials, score, result, created_at)
      VALUES (${entry.id}, ${entry.initials}, ${entry.score}, ${entry.result}, ${entry.date})
    `;
  }

  return NextResponse.json({
    scores: scores.slice(0, 8)
  });
}
