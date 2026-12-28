import { NextRequest, NextResponse } from "next/server";
import { auditHttpEndpoint } from "@/lib/httpProbe";
import { sanitizeHttpsUrl } from "@/lib/validators";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const url = sanitizeHttpsUrl(searchParams.get("url") || "");

  if (!url) {
    return NextResponse.json({ error: "Provide a valid public HTTP/HTTPS URL." }, { status: 400 });
  }

  try {
    const audit = await auditHttpEndpoint(url);
    return NextResponse.json(audit);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "HTTP audit failed." },
      { status: 502 }
    );
  }
}
