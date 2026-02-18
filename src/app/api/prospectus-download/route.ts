import { NextResponse } from "next/server";

interface ProspectusRequest {
  sourcePage?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ProspectusRequest;
    const sourcePage = body.sourcePage ?? "unknown";

    // Replace with analytics instrumentation and download audit trail.
    const trackedPayload = {
      sourcePage,
      timestamp: new Date().toISOString()
    };

    return NextResponse.json(
      {
        ok: true,
        tracking: trackedPayload,
        downloadUrl: "/prospectus/archie-prospectus.pdf"
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to track prospectus request."
      },
      { status: 500 }
    );
  }
}
