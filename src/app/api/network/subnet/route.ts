import { NextRequest, NextResponse } from "next/server";
import { calculateSubnet } from "@/lib/cidr";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const cidr = searchParams.get("cidr") || "";

  try {
    const result = calculateSubnet(cidr);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Invalid CIDR input." },
      { status: 400 }
    );
  }
}
