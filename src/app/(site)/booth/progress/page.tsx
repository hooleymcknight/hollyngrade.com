'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from "next/navigation";
import LookUpStyle from "@/lib/streamStyles";
import { Suspense } from 'react';

import "./progbar.css";

// ---- constants ----
const TITLE: string = 'Booth surgery fund';
const GOAL: number = 3400;
const BASE_AMOUNT: number = 1649.99; // total raised before the GSheet started counting
const START_TIME: string = '2026-12-18T17:05:00Z'; // only GSheet donations AFTER this count (skips test payments)
const POLL_MS: number = 10000;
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

const fmt: Intl.NumberFormat = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
});

function ProgressPage(): React.ReactElement {
    const [total, setTotal] = useState<number>(BASE_AMOUNT);

    const params = useSearchParams();
    const stream: string | null = params.get('stream');
    const barStyle = stream ? LookUpStyle(stream, "boothProgBarStyles") : undefined;

    useEffect(() => {
        async function poll(): Promise<void> {
            try {
                const res: Response = await fetch('/api/donations', { cache: 'no-store' });
                if (!res.ok) return;
                const data: DonationsResponse = await res.json();
                const list: Donation[] = data.donations ?? [];
                const start: number = new Date(START_TIME).getTime();
                const added: number = list
                    .filter((d: Donation) => new Date(d.time).getTime() > start)
                    .reduce((sum: number, d: Donation) => sum + d.amount, 0);
                setTotal(Math.round((BASE_AMOUNT + added) * 100) / 100);
            } catch {
                // keep showing the last total
            }
        }

        poll();
        const timer: ReturnType<typeof setInterval> = setInterval(poll, POLL_MS);
        return () => clearInterval(timer);
    }, []);

    const pct: number = Math.min(100, (total / GOAL) * 100);

    return (
        <>
            { stream ? 
                <link href={"/booth/styles/" + stream + ".css"} rel="stylesheet" />
            : null }
            <div className="main-container" data-stream={stream ? stream : 'default'}>
                <div className="goal">
                    <div className="goal-head">
                        <span className="goal-title">{TITLE}</span>
                        <span className="goal-amount">
                            <span className="currency">$</span>
                            <span>{fmt.format(total)}</span> / <span className="currency">$</span>
                            <span>{fmt.format(GOAL)}</span>
                        </span>
                    </div>

                    <div className="goal-track" style={{ ['--pct' as string]: pct }}>
                        <div className="goal-fill">
                            <span id="percentage">{Math.floor(pct)}%</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default function ProgressBar() {
    return (
        <>
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:wght@600;700;800&display=swap"
                rel="stylesheet"
            />
            <style>{'html, body { background: transparent !important; } nav { display: none !important; }'}</style>
            <Suspense>
                <ProgressPage />
            </Suspense>
        </>
    )
}