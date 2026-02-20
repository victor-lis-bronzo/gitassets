import { NextRequest, NextResponse } from "next/server";
import { UserCardService } from "@gitassets/core";

export async function GET(
  request: NextRequest,
  props: { params: Promise<{ id: string }> },
) {
  const params = await props.params;
  const { id } = params;
  try {
    const { svgContent } = await UserCardService.getGuestCardSvgData(id);
    return new NextResponse(svgContent, {
      status: 200,
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch (error) {
    console.error("Error getting guest card SVG data:", error);
    return NextResponse.json(
      { error: "Failed to fetch data from backend" },
      { status: 500 },
    );
  }
}
