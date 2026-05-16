import { NextResponse } from "next/server";
import { verifyIdTokenFromRequest } from "@/lib/auth";
import { syncDeckFromSheet } from "@/lib/sync";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { deckId?: string; sheetUrl?: string; ownerUserId?: string; deckName?: string }
    | null;

  if (!body?.deckId || !body.sheetUrl) {
    return NextResponse.json({ ok: false, message: "deckId and sheetUrl are required" }, { status: 400 });
  }

  let tokenPayload;

  try {
    tokenPayload = await verifyIdTokenFromRequest(request);
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "Unauthorized";
    return NextResponse.json({ ok: false, message }, { status: 401 });
  }

  const result = await syncDeckFromSheet({
    deckId: body.deckId,
    sheetUrl: body.sheetUrl,
    ownerUserId: tokenPayload.uid,
    deckName: body.deckName,
  });

  return NextResponse.json({
    ok: result.status === "success",
    ...result,
  });
}
