"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
  TimeSeriesScale
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler, TimeSeriesScale);

export type SeriesPoint = { t: number; c: number };

type Props = {
  loading: boolean;
  error: boolean;
  series: SeriesPoint[];
};

export function PriceChart({ loading, error, series }: Props) {
  const labels = series.map(p => new Date(p.t * 1000).toLocaleDateString());
  const data = {
    labels,
    datasets: [
      {
        label: 'Close',
        data: series.map(p => p.c),
        borderColor: '#60a5fa',
        backgroundColor: 'rgba(96,165,250,0.2)',
        fill: true,
        pointRadius: 0,
        tension: 0.25
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false }, tooltip: { intersect: false, mode: 'index' as const } },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.05)' } },
      y: { grid: { color: 'rgba(255,255,255,0.05)' } }
    }
  };

  return (
    <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 12, padding: 12 }}>
      {loading ? (
        <div style={{ padding: 20, opacity: 0.7 }}>Loading chart?</div>
      ) : error ? (
        <div style={{ padding: 20, opacity: 0.7 }}>Failed to load chart</div>
      ) : (
        <Line data={data} options={options} />
      )}
    </div>
  );
}
