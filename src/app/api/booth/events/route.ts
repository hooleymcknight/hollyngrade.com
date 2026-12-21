import { boothEvents } from "@/lib/boothEvents";

export const dynamic = "force-dynamic";

export async function GET(req: Request): Promise<Response> {
    const encoder: TextEncoder = new TextEncoder();

    const stream: ReadableStream = new ReadableStream({
        start(controller: ReadableStreamDefaultController): void {
            const onPhoto = (data: { fileName: string }): void => {
                controller.enqueue(
                    encoder.encode(`data: ${JSON.stringify(data)}\n\n`)
                );
            };

            boothEvents.on("photo", onPhoto);

            req.signal.addEventListener("abort", () => {
                boothEvents.off("photo", onPhoto);
                controller.close();
            });
        },
    });

    return new Response(stream, {
        headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache, no-transform",
            "X-Accel-Buffering": "no",
        },
    });
}