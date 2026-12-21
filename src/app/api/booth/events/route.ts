import { boothEvents } from "@/lib/boothEvents";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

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

            controller.enqueue(encoder.encode(`: connected\n\n`));

            const heartbeat: ReturnType<typeof setInterval> = setInterval(() => {
                controller.enqueue(encoder.encode(`: ping\n\n`));
            }, 20000);

            req.signal.addEventListener("abort", () => {
                clearInterval(heartbeat);
                boothEvents.off("photo", onPhoto);
                controller.close();
            });
        },
    });

    return new Response(stream, {
        headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache, no-transform",
            Connection: "keep-alive",
            "X-Accel-Buffering": "no",
        },
    });
}