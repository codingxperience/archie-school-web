import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/forms";
import { isLikelySpam } from "@/lib/security/spam";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Invalid contact payload."
        },
        { status: 400 }
      );
    }

    if (isLikelySpam(parsed.data.website)) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    // Replace with email delivery and ticket tracking integration.
    return NextResponse.json(
      {
        ok: true,
        message: "Message received."
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process contact message."
      },
      { status: 500 }
    );
  }
}
