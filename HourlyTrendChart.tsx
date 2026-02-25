import React, { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { WeatherData } from '../services/weatherApi';
import { getTemperatureColor, celsiusToFahrenheit } from '../services/weatherApi';
import { formatHourLabel } from '../utils/formatters';

interface HourlyTrendChartProps {
  data: WeatherData;
}

interface ChartDataPoint {
  time: string;
  temp: number;
  tempF: number;
  color: string;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const temp = payload[0].value as number;
    const color = getTemperatureColor(temp);
    return (
      <div
        className="rounded-xl px-4 py-3"
        style={{
          background: 'rgba(13, 18, 40, 0.95)',
          border: `1px solid ${color}40`,
          boxShadow: `0 4px 20px rgba(0,0,0,0.5)`,
        }}
      >
        <p className="text-xs mb-1" style={{ color: 'oklch(0.60 0.04 240)' }}>{label}</p>
        <p className="text-lg font-bold font-display" style={{ color }}>
          {temp.toFixed(1)}°C
        </p>
        <p className="text-sm" style={{ color: 'oklch(0.55 0.04 240)' }}>
          {celsiusToFahrenheit(temp).toFixed(1)}°F
        </p>
      </div>
    );
  }
  return null;
};

const HourlyTrendChart: React.FC<HourlyTrendChartProps> = ({ data }) => {
  const chartData: ChartDataPoint[] = useMemo(() => {
    return data.hourly.time.map((time, i) => ({
      time: formatHourLabel(time),
      temp: data.hourly.temperature[i],
      tempF: celsiusToFahrenheit(data.hourly.temperature[i]),
      color: getTemperatureColor(data.hourly.temperature[i]),
    }));
  }, [data]);

  const minTemp = Math.min(...chartData.map((d) => d.temp)) - 2;
  const maxTemp = Math.max(...chartData.map((d) => d.temp)) + 2;

  return (
    <div className="glass-card rounded-3xl p-6 animate-slide-up w-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-semibold" style={{ color: 'oklch(0.85 0.04 240)' }}>
            24-Hour Temperature Trend
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'oklch(0.55 0.04 240)' }}>
            {data.location.name} · Today
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs" style={{ color: 'oklch(0.55 0.04 240)' }}>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: '#22d3ee' }} />
            Cold
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: '#fbbf24' }} />
            Warm
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: '#ef4444' }} />
            Hot
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="50%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(255,255,255,0.05)"
            vertical={false}
          />
          <XAxis
            dataKey="time"
            tick={{ fill: 'oklch(0.50 0.04 240)', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            interval={3}
          />
          <YAxis
            domain={[minTemp, maxTemp]}
            tick={{ fill: 'oklch(0.50 0.04 240)', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${Math.round(v)}°`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="temp"
            stroke="url(#lineGradient)"
            strokeWidth={2.5}
            fill="url(#tempGradient)"
            dot={false}
            activeDot={{
              r: 5,
              fill: '#22d3ee',
              stroke: 'rgba(34, 211, 238, 0.3)',
              strokeWidth: 4,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HourlyTrendChart;
