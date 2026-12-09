import { db } from "@/db";
import { sql } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

// Essencial: impede o Next.js de cachear a resposta no build
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    // Validação opcional do token enviado pelo GitHub Actions
    const expectedSecret = process.env.HEALTH_CHECK_SECRET;
    if (expectedSecret) {
      const authHeader = request.headers.get("authorization");
      if (authHeader !== `Bearer ${expectedSecret}`) {
        return NextResponse.json({ ok: false }, { status: 401 });
      }
    }

    // Sua query original no Postgres do Supabase
    await db.execute(sql`SELECT 1`);

    return NextResponse.json({
      ok: true,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Health check error:", error);

    return NextResponse.json({ ok: false }, { status: 500 });
  }
}