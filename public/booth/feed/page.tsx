"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const HOLD_MS: number = 10000; // how long pic stays
const FADE_MS: number = 600; // fade time
const GAP_MS: number = 4000; // gap between pics

export default function BoothOverlay(): React.JSX.Element {
    const [current, setCurrent] = useState<string | null>(null);
    const [visible, setVisible] = useState<boolean>(false);

    const queue = useRef<string[]>([]);
    const busy = useRef<boolean>(false);
    const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

    useEffect(() => {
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
            {current && (
                <div
                    style={{
                        opacity: visible ? 1 : 0,
                        transition: `opacity ${FADE_MS}ms`,
                        border: "4px solid hotpink",
                        background: "white",
                        padding: 8,
                    }}
                >
                    <Image
                        src={`/api/booth/pics/${current}`}
                        alt="Booth"
                        style={{ maxWidth: "60vw", maxHeight: "60vh", display: "block" }}
                    />
                </div>
            )}
        </div>
    );
}