"use client";
import { useEffect, useRef, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import LookUpStyle from "@/lib/streamStyles";

const HOLD_MS: number = 45000; // how long pic stays
const FADE_MS: number = 600; // fade time
const GAP_MS: number = 5000; // gap between pics

function BoothFeedInner(): React.JSX.Element {
    const [current, setCurrent] = useState<string | null>(null);
    const [visible, setVisible] = useState<boolean>(false);

    const queue = useRef<string[]>([]);
    const busy = useRef<boolean>(false);
    const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

    const params = useSearchParams();
    const testParam: string | null = params.get('test');
    const photo: string | null = params.get('photo') ?? 'c004d974-43d1-42ff-88c6-d3d568f1fa24.jpg';
    const isTest = (testParam && Number(testParam) > 0 && photo);

    const stream: string | null = params.get('stream');
    const feedStyle = stream ? LookUpStyle(stream, "boothFeedStyles") : undefined;

    useEffect(() => {
        if (isTest) return;

        function later(fn: () => void, ms: number): void {
            timers.current.push(setTimeout(fn, ms));
        }

        function showNext(): void {
            if (busy.current) return;

            const next: string | undefined = queue.current.shift();
            if (!next) return;

            busy.current = true;
            setCurrent(next);
            setVisible(true);

            later(() => setVisible(false), HOLD_MS);
            later(() => setCurrent(null), HOLD_MS + FADE_MS);
            later(() => {
                busy.current = false;
                showNext();
            }, HOLD_MS + FADE_MS + GAP_MS);
        }

        const source: EventSource = new EventSource("/api/booth/events");

        source.onmessage = (event: MessageEvent<string>): void => {
            const data: { fileName: string } = JSON.parse(event.data);
            queue.current.push(data.fileName);
            showNext();
        };

        return () => {
            source.close();
            timers.current.forEach(clearTimeout);
        };
    }, []);

    return (
        <div
            style={{
                position: "fixed",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "transparent",
            }}
        >
            {current && feedStyle && (
                <div
                    style={{
                        position: 'relative',
                        opacity: visible ? 1 : 0,
                        transition: `opacity ${FADE_MS}ms`,
                        border: feedStyle?.border ??  "none",
                        background: feedStyle?.matColor ?? 'white',
                        padding: feedStyle?.matSize ?? 8,
                        borderRadius: feedStyle?.borderRadius ?? '',
                    }}
                >
                    {feedStyle?.topBar ? feedStyle.topBar : null}
                    <img
                        src={`/api/booth/pics/${current}`}
                        alt="Booth"
                        style={{ maxWidth: "60vw", maxHeight: "60vh", display: "block", border: feedStyle?.imgBorder ?? '', }}
                    />
                </div>
            )}

            { !current && isTest && (
                <div
                    style={{
                        position: 'relative',
                        opacity: 1,
                        transition: `opacity ${FADE_MS}ms`,
                        border: feedStyle?.border ??  "none",
                        background: feedStyle?.matColor ?? 'white',
                        padding: feedStyle?.matSize ?? 8,
                        borderRadius: feedStyle?.borderRadius ?? '',
                    }}
                >
                    {feedStyle?.topBar ? feedStyle.topBar : null}
                    <img
                        src={`/api/booth/pics/${photo}`}
                        alt="Booth"
                        style={{ maxWidth: "60vw", maxHeight: "60vh", display: "block", border: feedStyle?.imgBorder ?? '', }}
                    />
                </div>
            )}
        </div>
    );
}

export default function BoothFeed () {
    return (
        <>
            <style>{'html, body { background: transparent !important; } nav { display: none !important; }'}</style>
            <Suspense>
                <BoothFeedInner />
            </Suspense>
        </>
    )
}