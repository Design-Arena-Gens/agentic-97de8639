"use client";

import { useMemo, useState } from "react";
import useSWR from "swr";
import { PriceCard } from "@/components/PriceCard";
import { PriceChart } from "@/components/PriceChart";

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
};

export default function Page() {
  const [exchange, setExchange] = useState<"NS" | "BO">("NS");
  const symbol = useMemo(() => (exchange === "NS" ? "INTELLECT.NS" : "INTELLECT.BO"), [exchange]);

  const { data: quote, isLoading: loadingQuote, error: quoteError } = useSWR(
    `/api/quote?symbol=${encodeURIComponent(symbol)}`,
    fetcher,
    { refreshInterval: 15000 }
  );

  const { data: chart, isLoading: loadingChart, error: chartError } = useSWR(
    `/api/chart?symbol=${encodeURIComponent(symbol)}&range=1y&interval=1d`,
    fetcher,
    { refreshInterval: 60000 }
  );

  return (
    <div>
      <header style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <h1 style={{ fontSize: 24, margin: 0 }}>Intellect Design Arena Ltd ? Share Price</h1>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button
            onClick={() => setExchange("NS")}
            style={{
              padding: '6px 10px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: exchange === 'NS' ? '#3b82f6' : '#253051',
              background: exchange === 'NS' ? '#1e3a8a' : '#121a2e',
              color: '#cfe1ff',
              cursor: 'pointer'
            }}
          >
            NSE
          </button>
          <button
            onClick={() => setExchange("BO")}
            style={{
              padding: '6px 10px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: exchange === 'BO' ? '#3b82f6' : '#253051',
              background: exchange === 'BO' ? '#1e3a8a' : '#121a2e',
              color: '#cfe1ff',
              cursor: 'pointer'
            }}
          >
            BSE
          </button>
        </div>
      </header>

      <PriceCard
        loading={loadingQuote}
        error={!!quoteError}
        name={quote?.shortName || 'Intellect Design Arena Ltd'}
        symbol={symbol}
        price={quote?.regularMarketPrice}
        change={quote?.regularMarketChange}
        percent={quote?.regularMarketChangePercent}
        currency={quote?.currency}
        marketTime={quote?.regularMarketTime}
        exchangeName={quote?.fullExchangeName}
      />

      <section style={{ marginTop: 20 }}>
        <PriceChart
          loading={loadingChart}
          error={!!chartError}
          series={chart?.series || []}
        />
      </section>

      <p style={{ opacity: 0.6, fontSize: 12, marginTop: 12 }}>
        Data source: Yahoo Finance (unofficial). Delayed; for information only.
      </p>
    </div>
  );
}
