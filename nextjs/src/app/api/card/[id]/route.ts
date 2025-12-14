import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  props: { params: Promise<{ id: string }> }
) {
  const params = await props.params;
  const { id } = params;

  if (!process.env.API_URL) {
    return NextResponse.json(
      { error: "API_URL environment variable is not set" },
      { status: 500 }
    );
  }

  const backendUrl = `${process.env.API_URL}/card/${id}`;

  try {
    const response = await fetch(backendUrl, {
      method: "GET",
      headers: {
        "Content-Type": "image/svg+xml",
      },
    });

    if (!response.ok) {
      try {
        const errorData = await response.json();
        return NextResponse.json(errorData, { status: response.status });
      } catch (jsonError) {
        const errorText = await response.text();
        return new NextResponse(errorText, { status: response.status });
      }
    }

    const svgText = await response.text();
    
    return new NextResponse(svgText, {
      status: 200,
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch (error) {
    console.error("Error proxying request to backend:", error);
    return NextResponse.json(
      { error: "Failed to fetch data from backend" },
      { status: 500 }
    );
  }
}
