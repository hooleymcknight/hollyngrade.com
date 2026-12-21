import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { randomUUID } from "node:crypto";
import { boothEvents } from "@/lib/boothEvents";

const ACCEPTED_FILE_TYPES: string[] = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE: number = 10 * 1024 * 1024; // 10 MB in bytes
const EXTENSIONS: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
};

export async function POST(req: Request): Promise<Response> {
    const session = await getServerSession(authOptions);

    if (
        !session?.user?.id ||
        session.user.id !== process.env.HOLLYN_TWITCH_ID
    ) {
        return new Response("Forbidden", { status: 403 });
    }

    // steps 2-7 go here
    const upload: FormDataEntryValue | null = (await req.formData()).get('photo');

    if (!(upload instanceof File)) return new Response("No file", { status: 400 });
    const boothPic: File = upload;
    if (!ACCEPTED_FILE_TYPES.includes(boothPic.type)) return new Response("Unsupported media type", { status: 415 });
    if (boothPic.size > MAX_FILE_SIZE) return new Response("Payload too large", { status: 413 });

    const fileName: string = `${randomUUID()}.${EXTENSIONS[boothPic.type]}`;
    const uploadDir: string | undefined = process.env.BOOTH_UPLOAD_DIR;
    if (!uploadDir) return new Response("Server not configured", { status: 500 });

    await mkdir(uploadDir, { recursive: true });
    const bytes: ArrayBuffer = await boothPic.arrayBuffer();
    await writeFile(path.join(uploadDir, fileName), Buffer.from(bytes));
    console.log(path.join(uploadDir, fileName))
    boothEvents.emit("photo", { fileName });

    return new Response("ok");
}