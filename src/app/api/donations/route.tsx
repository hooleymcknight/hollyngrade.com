// Proxy so the browser never has to talk to Google directly (avoids CORS surprises).
// Needs DONATIONS_URL in .env.local (the Apps Script /exec URL).

export const dynamic = 'force-dynamic';

export async function GET(): Promise<Response> {
    const url: string | undefined = process.env.DONATIONS_URL;
    if (!url) {
        return Response.json({ error: 'DONATIONS_URL not set' }, { status: 500 });
    }
    try {
        const res: Response = await fetch(url, { cache: 'no-store', redirect: 'follow' });
        const data: unknown = await res.json();
        return Response.json(data, { headers: { 'Cache-Control': 'no-store' } });
    } catch {
        return Response.json({ error: 'fetch failed' }, { status: 502 });
    }
}