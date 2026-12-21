import { readFile } from "node:fs/promises";
import path from "node:path";

const FILE_NAME_PATTERN: RegExp = /^[0-9a-f-]{36}\.(jpg|png|webp)$/;

const CONTENT_TYPES: Record<string, string> = {
    jpg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
};

export async function GET(
    req: Request,
    { params }: { params: Promise<{ fileName: string }> }
): Promise<Response> {
    const { fileName } = await params;

    if (!FILE_NAME_PATTERN.test(fileName)) {
        return new Response("Bad file name", { status: 400 });
    }

    const uploadDir: string | undefined = process.env.BOOTH_UPLOAD_DIR;
    if (!uploadDir) {
        return new Response("Server not configured", { status: 500 });
    }

    const extension: string = fileName.split(".").pop() ?? "";
    const contentType: string | undefined = CONTENT_TYPES[extension];
    if (!contentType) {
        return new Response("Bad file name", { status: 400 });
    }

    try {
        const buffer: Buffer = await readFile(path.join(uploadDir, fileName));

        return new Response(new Uint8Array(buffer), {
            headers: {
                "Content-Type": contentType,
                "Cache-Control": "public, max-age=31536000, immutable",
            },
        });
    } catch {
        return new Response("Not found", { status: 404 });
    }
}