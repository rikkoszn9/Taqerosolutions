import { NextResponse } from "next/server";
import { deliver } from "@/lib/deliver";
import { normalise, validate } from "@/lib/enquiry";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ code: "invalid" }, { status: 400 });
  }

  // Hidden field that people never see. Only automated submissions fill it in.
  if (typeof body === "object" && body !== null && "contact_ref" in body && body.contact_ref) {
    return NextResponse.json({ code: "rejected" }, { status: 400 });
  }

  const enquiry = normalise(body);
  const errors = validate(enquiry);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ code: "invalid", errors }, { status: 422 });
  }

  const result = await deliver(enquiry);
  if (result === "delivered") return NextResponse.json({ code: "delivered" });
  if (result === "not_configured")
    return NextResponse.json({ code: "not_configured" }, { status: 503 });
  return NextResponse.json({ code: "failed" }, { status: 502 });
}
