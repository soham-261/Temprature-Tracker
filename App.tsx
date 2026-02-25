import React, { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import ParticleBackground from './components/ParticleBackground';
import LocationInput from './components/LocationInput';
import WeatherDisplay from './components/WeatherDisplay';
import HourlyTrendChart from './components/HourlyTrendChart';
import SaveReadingButton from './components/SaveReadingButton';
import ReadingsHistory from './components/ReadingsHistory';
import { useWeatherData } from './hooks/useWeatherData';
import { Skeleton } from '@/components/ui/skeleton';

const App: React.FC = () => {
  const {
    cityInput,
    setCityInput,
    searchCity,
    weatherData,
    isLoading,
    isError,
    error,
  } = useWeatherData();

  return (
    <div className="relative min-h-screen">
      {/* Animated background */}
      <ParticleBackground />

      {/* Main content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="pt-8 pb-4 px-4">
          <div className="max-w-5xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <img
                src="/assets/generated/thermometer-icon.dim_256x256.png"
                alt="Thermometer"
                className="w-10 h-10 object-contain animate-float"
              />
              <h1
                className="text-3xl md:text-4xl font-bold font-display tracking-tight"
                style={{
                  background: 'linear-gradient(135deg, #22d3ee 0%, #a855f7 50%, #f97316 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                ThermoTrack
              </h1>
            </div>
            <p className="text-sm" style={{ color: 'oklch(0.55 0.04 240)' }}>
              Real-time temperature tracking powered by Open-Meteo
            </p>
          </div>
        </header>

        {/* Main */}
        <main className="flex-1 px-4 pb-8">
          <div className="max-w-5xl mx-auto space-y-6">
            {/* Search */}
            <section>
              <LocationInput
                cityInput={cityInput}
                setCityInput={setCityInput}
                onSearch={searchCity}
                isLoading={isLoading}
              />
            </section>

            {/* Error state */}
            {isError && (
              <div
                className="glass-card rounded-2xl p-4 flex items-center gap-3 animate-fade-in"
                style={{ borderColor: 'rgba(239, 68, 68, 0.3)' }}
              >
                <AlertCircle className="w-5 h-5 shrink-0" style={{ color: '#ef4444' }} />
                <div>
                  <p className="text-sm font-medium" style={{ color: '#ef4444' }}>
                    {error?.message || 'Failed to fetch weather data'}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: 'oklch(0.55 0.04 240)' }}>
                    Please check the city name and try again
                  </p>
                </div>
              </div>
            )}

            {/* Loading skeleton */}
            {isLoading && (
              <div className="space-y-6 animate-pulse">
                <Skeleton
                  className="h-52 w-full rounded-3xl"
                  style={{ background: 'rgba(255,255,255,0.05)' }}
                />
                <Skeleton
                  className="h-64 w-full rounded-3xl"
                  style={{ background: 'rgba(255,255,255,0.05)' }}
                />
              </div>
            )}

            {/* Weather data */}
            {weatherData && !isLoading && (
              <>
                {/* Weather display + save button */}
                <section className="relative">
                  <WeatherDisplay data={weatherData} />
                  <div className="flex justify-end mt-3">
                    <SaveReadingButton weatherData={weatherData} />
                  </div>
                </section>

                {/* Hourly chart */}
                <section>
                  <HourlyTrendChart data={weatherData} />
                </section>
              </>
            )}

            {/* Empty state when no search yet */}
            {!weatherData && !isLoading && !isError && (
              <div className="text-center py-16 animate-fade-in">
                <div className="text-7xl mb-4 animate-float">🌡️</div>
                <h2
                  className="text-xl font-semibold mb-2"
                  style={{ color: 'oklch(0.70 0.04 240)' }}
                >
                  Search for a city to get started
                </h2>
                <p className="text-sm" style={{ color: 'oklch(0.50 0.04 240)' }}>
                  Get real-time temperature, feels-like, and hourly trends for any city worldwide
                </p>
              </div>
            )}

            {/* Readings history */}
            <section>
              <ReadingsHistory />
            </section>
          </div>
        </main>

        {/* Footer */}
        <footer
          className="py-6 px-4 text-center"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-xs" style={{ color: 'oklch(0.45 0.04 240)' }}>
            © {new Date().getFullYear()} ThermoTrack · Data from{' '}
            <a
              href="https://open-meteo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
              style={{ color: '#22d3ee' }}
            >
              Open-Meteo
            </a>{' '}
            · Built with{' '}
            <span style={{ color: '#ef4444' }}>♥</span>{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'thermotrack')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
              style={{ color: '#22d3ee' }}
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
