import React, { useMemo } from 'react';
import { History, MapPin, Thermometer, Clock } from 'lucide-react';
import { useGetAllReadings } from '../hooks/useQueries';
import { formatTimestamp, timeAgo } from '../utils/formatters';
import { getTemperatureColor, celsiusToFahrenheit } from '../services/weatherApi';
import type { TemperatureReading } from '../backend';
import { Skeleton } from '@/components/ui/skeleton';

interface FlatReading extends TemperatureReading {
  locationKey: string;
}

const ReadingCard: React.FC<{ reading: FlatReading; index: number }> = ({ reading, index }) => {
  const tempC = reading.unit === 'C' ? reading.temperature : (reading.temperature - 32) * 5 / 9;
  const tempF = reading.unit === 'F' ? reading.temperature : celsiusToFahrenheit(reading.temperature);
  const color = getTemperatureColor(tempC);

  return (
    <div
      className="rounded-2xl p-4 transition-all duration-200 hover:scale-[1.01] animate-fade-in"
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.06)',
        animationDelay: `${index * 50}ms`,
        animationFillMode: 'both',
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <MapPin className="w-3 h-3 shrink-0" style={{ color: '#22d3ee' }} />
            <span
              className="text-sm font-medium truncate"
              style={{ color: 'oklch(0.80 0.04 240)' }}
            >
              {reading.location}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3 h-3 shrink-0" style={{ color: 'oklch(0.50 0.04 240)' }} />
            <span className="text-xs" style={{ color: 'oklch(0.50 0.04 240)' }}>
              {formatTimestamp(reading.timestamp)}
            </span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div
            className="text-2xl font-bold font-display"
            style={{ color }}
          >
            {Math.round(tempC)}°C
          </div>
          <div className="text-xs" style={{ color: 'oklch(0.50 0.04 240)' }}>
            {Math.round(tempF)}°F
          </div>
          <div
            className="text-xs mt-0.5 font-medium"
            style={{ color: 'oklch(0.50 0.04 240)' }}
          >
            {timeAgo(reading.timestamp)}
          </div>
        </div>
      </div>
    </div>
  );
};

const ReadingsHistory: React.FC = () => {
  const { data, isLoading, isError } = useGetAllReadings();

  const flatReadings = useMemo<FlatReading[]>(() => {
    if (!data) return [];
    const all: FlatReading[] = [];
    for (const [locationKey, readings] of data) {
      for (const r of readings) {
        all.push({ ...r, locationKey });
      }
    }
    // Sort by timestamp descending
    all.sort((a, b) => {
      const diff = b.timestamp - a.timestamp;
      return diff > 0n ? 1 : diff < 0n ? -1 : 0;
    });
    return all;
  }, [data]);

  return (
    <div className="glass-card rounded-3xl p-6 animate-slide-up w-full">
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: 'rgba(249, 115, 22, 0.15)', border: '1px solid rgba(249, 115, 22, 0.3)' }}
        >
          <History className="w-4 h-4" style={{ color: '#f97316' }} />
        </div>
        <div>
          <h3 className="text-base font-semibold" style={{ color: 'oklch(0.85 0.04 240)' }}>
            Saved Readings
          </h3>
          <p className="text-xs" style={{ color: 'oklch(0.55 0.04 240)' }}>
            {flatReadings.length} reading{flatReadings.length !== 1 ? 's' : ''} stored
          </p>
        </div>
      </div>

      {isLoading && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 w-full rounded-2xl" style={{ background: 'rgba(255,255,255,0.05)' }} />
          ))}
        </div>
      )}

      {isError && (
        <div
          className="rounded-2xl p-4 text-center"
          style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)' }}
        >
          <p className="text-sm" style={{ color: '#ef4444' }}>Failed to load readings</p>
        </div>
      )}

      {!isLoading && !isError && flatReadings.length === 0 && (
        <div className="text-center py-10">
          <div className="text-4xl mb-3">🌡️</div>
          <p className="text-sm font-medium" style={{ color: 'oklch(0.60 0.04 240)' }}>
            No readings saved yet
          </p>
          <p className="text-xs mt-1" style={{ color: 'oklch(0.45 0.04 240)' }}>
            Search for a city and save a reading to see it here
          </p>
        </div>
      )}

      {!isLoading && flatReadings.length > 0 && (
        <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
          {flatReadings.map((reading, i) => (
            <ReadingCard
              key={`${reading.locationKey}-${reading.timestamp.toString()}`}
              reading={reading}
              index={i}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ReadingsHistory;
