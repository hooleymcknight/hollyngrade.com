'use client';
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from "next/navigation";
import { Suspense } from 'react';

import "../../../../../public/booth/styles/videovomit.css";

// ---- constants ----
const ALERT_GIF: string = '/booth/alerts/booth-camera-loop.gif'; // file in /public; swap for your real gif
const POLL_MS: number = 5000; // how often to check for new donations
const SHOW_MS: number = 12000; // how long each alert stays up
const GAP_MS: number = 1000; // pause between back-to-back alerts
const MAX_NOTE_CHARS: number = 200;
// --------------------------------

type Donation = {
    time: string;
    amount: number;
    note: string;
    id: string;
};

type DonationsResponse = {
    donations?: Donation[];
};

const money: Intl.NumberFormat = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
});

function Alert(): React.ReactElement {
    const [current, setCurrent] = useState<Donation | null>(null);
    const ding = useRef<HTMLAudioElement | null>(null);

    const seen = useRef<Set<string>>(new Set());
    const queue = useRef<Donation[]>([]);
    const showing = useRef<boolean>(false);
    const initialized = useRef<boolean>(false);

    const params = useSearchParams();
    const showMs: number = Number(params.get('hold-alert') ?? SHOW_MS);

    function showNext(): void {
        if (showing.current) return;
        const next: Donation | undefined = queue.current.shift();
        if (!next) return;

        showing.current = true;
        if (ding.current) {
            ding.current.currentTime = 0;
            ding.current.play().catch(err => console.error(err));
        }
        setCurrent(next);

        setTimeout(() => {
            setCurrent(null);
            setTimeout(() => {
                showing.current = false;
                showNext();
            }, GAP_MS);
        }, showMs);
    }

    function enqueue(d: Donation): void {
        queue.current.push(d);
        showNext();
    }

    useEffect(() => {
        // made here because Audio only exists in the browser
        ding.current = new Audio('/twitchHudDing.mp3');

        // Test mode: open /booth/alerts?test in a browser to see a fake alert
        if (new URLSearchParams(window.location.search).has('test')) {
            enqueue({
                time: new Date().toISOString(),
                amount: 5,
                note: 'This is a test note! Thank you for helping Booth.',
                id: 'test-' + Date.now(),
            });
        }

        async function poll(): Promise<void> {
            try {
                const res: Response = await fetch('/api/donations', { cache: 'no-store' });
                if (!res.ok) return;
                const data: DonationsResponse = await res.json();
                const list: Donation[] = data.donations ?? [];

                if (!initialized.current) {
                    // First successful load: mark everything old as seen, so a refresh never replays
                    list.forEach((d: Donation) => seen.current.add(d.id));
                    initialized.current = true;
                    return;
                }

                list.forEach((d: Donation) => {
                    if (!seen.current.has(d.id)) {
                        seen.current.add(d.id);
                        enqueue(d);
                    }
                });
            } catch {
                // network blip: just try again next time
            }
        }

        poll();
        const timer: ReturnType<typeof setInterval> = setInterval(poll, POLL_MS);
        return () => clearInterval(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const note: string = current ? current.note.slice(0, MAX_NOTE_CHARS) : '';

    return (
        <>
            <main className="flex min-h-screen items-center justify-center">
                {current && (
                    <div className="vvtv flex max-w-xl flex-col items-center gap-4 text-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={ALERT_GIF} alt="" className="max-h-64" />
                        <div className="text-5xl font-bold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                            {money.format(current.amount)}
                        </div>
                        {note && (
                            <div className="text-2xl text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                                {note}
                            </div>
                        )}
                    </div>
                )}
            </main>
        </>
    );
}

export default function AlertsPage() {
    return (
        <>
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:wght@600;700;800&display=swap"
                rel="stylesheet"
            />
            <style>{'html, body { background: transparent !important; } nav { display: none !important; }'}</style>
            <Suspense>
                <Alert />
            </Suspense>
        </>
    )
}