import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { existsSync } from "fs";
import path from "path";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  const { filename } = await params;

  // Security: prevent directory traversal attacks
  const safeName = path.basename(filename);
  const filepath = path.join(process.cwd(), "uploads", safeName);

  if (!existsSync(filepath)) {
    return new NextResponse("Not found", { status: 404 });
  }

  const file = await readFile(filepath);

  // Determine content type from extension
  const ext = safeName.split(".").pop()?.toLowerCase();
  const contentTypeMap: Record<string, string> = {
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
    gif: "image/gif",
  };
  const contentType = contentTypeMap[ext || ""] || "application/octet-stream";

  return new NextResponse(file, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
