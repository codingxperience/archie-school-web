import { NextResponse } from "next/server";
import { inquirySchema } from "@/lib/validation/forms";
import { isLikelySpam } from "@/lib/security/spam";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = inquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Invalid inquiry payload."
        },
        { status: 400 }
      );
    }

    if (isLikelySpam(parsed.data.website)) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    // Replace with CMS, CRM, or email provider integration.
    return NextResponse.json(
      {
        ok: true,
        message: "Inquiry received."
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process inquiry."
      },
      { status: 500 }
    );
  }
}
