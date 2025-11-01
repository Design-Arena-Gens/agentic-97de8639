"use client";

type Props = {
  loading: boolean;
  error: boolean;
  name: string;
  symbol: string;
  price?: number;
  change?: number;
  percent?: number;
  currency?: string;
  marketTime?: number;
  exchangeName?: string;
};

function formatNumber(n?: number, digits: number = 2) {
  if (typeof n !== 'number' || Number.isNaN(n)) return '-';
  return n.toLocaleString(undefined, { maximumFractionDigits: digits, minimumFractionDigits: digits });
}

function formatTime(ts?: number) {
  if (!ts) return '';
  const d = new Date(ts * 1000);
  return d.toLocaleString();
}

export function PriceCard({ loading, error, name, symbol, price, change, percent, currency, marketTime, exchangeName }: Props) {
  const isUp = typeof change === 'number' && change >= 0;
  const bg = '#0f172a';
  const border = '#1e293b';
  const accent = isUp ? '#22c55e' : '#ef4444';

  return (
    <div style={{
      background: bg,
      border: `1px solid ${border}`,
      borderRadius: 12,
      padding: 16,
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }}>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>{name}</h2>
          <span style={{ opacity: 0.7 }}>{symbol}</span>
          {exchangeName && <span style={{ opacity: 0.5, fontSize: 12 }}>? {exchangeName}</span>}
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 6 }}>
          <span style={{ fontSize: 32, fontWeight: 600 }}>
            {loading ? '?' : `${formatNumber(price)} ${currency || ''}`}
          </span>
          <span style={{ color: accent }}>
            {loading || error ? '' : `${formatNumber(change)} (${formatNumber(percent)}%)`}
          </span>
        </div>
        <div style={{ opacity: 0.6, marginTop: 4, fontSize: 12 }}>
          {loading ? 'Loading?' : error ? 'Failed to load data' : `Updated: ${formatTime(marketTime)}`}
        </div>
      </div>
    </div>
  );
}
