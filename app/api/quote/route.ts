import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get('symbol') || 'INTELLECT.NS';

  const url = `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${encodeURIComponent(symbol)}`;

  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      return NextResponse.json({ error: 'Upstream error' }, { status: res.status });
    }
    const json = await res.json();
    const q = json?.quoteResponse?.result?.[0] || {};

    return NextResponse.json({
      shortName: q.shortName,
      symbol: q.symbol,
      currency: q.currency,
      regularMarketPrice: q.regularMarketPrice,
      regularMarketChange: q.regularMarketChange,
      regularMarketChangePercent: q.regularMarketChangePercent,
      regularMarketTime: q.regularMarketTime,
      fullExchangeName: q.fullExchangeName
    }, { headers: { 'Cache-Control': 's-maxage=15, stale-while-revalidate=60' } });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}
