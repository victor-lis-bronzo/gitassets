import { NextRequest, NextResponse } from "next/server";
import { UserCardService } from "@gitassets/core";

function isImageUrl(url: string): boolean {
  if (typeof url !== "string") return false;
  return (
    url.startsWith("http") &&
    (url.match(/\.(jpeg|jpg|gif|png|webp|svg)$/i) !== null ||
      url.includes("avatars.githubusercontent.com") ||
      url.includes("googleusercontent.com"))
  );
}

async function fetchImageBase64(
  url: string,
): Promise<{ base64: string; mime: string }> {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Failed to fetch image");
  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const mime = response.headers.get("content-type") || "image/png";
  return { base64: buffer.toString("base64"), mime };
}

export async function GET(
  request: NextRequest,
  props: { params: Promise<{ id: string }> },
) {
  const params = await props.params;
  const { id } = params;

  try {
    let { svgTemplate, data } = await UserCardService.getGuestCardSvgData(id);

    const keys = Object.keys(data);
    let finalSvgContent = svgTemplate;

    for (const key of keys) {
      const value = data[key] as string;
      const placeholder = `{{${key}}}`;
      let replacement = value || "";

      if (isImageUrl(value)) {
        try {
          const { base64, mime } = await fetchImageBase64(value);
          replacement = `data:${mime};base64,${base64}`;
        } catch (error) {
          console.warn(`[Base64 Conversion Failed] key: ${key}, url: ${value}`);
        }
      }

      finalSvgContent = finalSvgContent.replaceAll(placeholder, replacement);
    }

    return new NextResponse(finalSvgContent, {
      status: 200,
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "max-age=0, no-cache, no-store, must-revalidate",
        Pragma: "no-cache",
        Expires: "0",
      },
    });
  } catch (error) {
    console.error("Error generating guest card SVG:", error);
    return NextResponse.json(
      { error: "Failed to generate card" },
      { status: 500 },
    );
  }
}
