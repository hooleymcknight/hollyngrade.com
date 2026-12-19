'use client';

import { useEffect, useState } from 'react';

// ---- Settings you can tweak ----
const TITLE: string = 'Booth surgery fund';
const GOAL: number = 3400;
const BASE_AMOUNT: number = 1649.99; // total raised before the Sheet started counting
const START_TIME: string = '2026-12-18T17:05:00Z'; // only Sheet donations AFTER this count (skips test payments)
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

export default function ProgressPage(): React.ReactElement {
  const [total, setTotal] = useState<number>(BASE_AMOUNT);

  useEffect(() => {
    async function poll(): Promise<void> {
      try {
        const res: Response = await fetch('/api/donations', { cache: 'no-store' });
        if (!res.ok) return;
        const data: DonationsResponse = await res.json();
        const list: Donation[] = data.donations ?? [];
        console.log(list);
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
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@600;700;800&display=swap"
        rel="stylesheet"
      />
      <style>{CSS}</style>
      <div className="main-container">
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

// Your CSS, unchanged
const CSS: string = `
html, body {
  margin: 0;
  padding: 0;
  background: transparent !important;
}

.goal {
  width: 100%;
  box-sizing: border-box;
  padding: 20px 28px 24px;
  border-radius: 28px;
  background: rgba(14, 8, 26, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.12);
  font-family: Inter, system-ui, sans-serif;
  color: #ffffff;
}

.goal-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 14px;
  white-space: nowrap;
}

.goal-title {
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.goal-amount {
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.goal-track {
  height: 40px;
  border-radius: 999px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.25);
}

.goal-fill {
  height: 100%;
  width: calc(var(--pct) * 1%);
  min-width: 40px;
  border-radius: 999px;
  background: linear-gradient(135deg, #a855f7, #6b8cf5);
  transition: width 0.8s ease;
  position: relative;
}

#percentage {
  display: block;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  font-weight: bold;
  font-size: 32px;
}
`;