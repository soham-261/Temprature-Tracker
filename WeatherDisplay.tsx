import React from 'react';
import { Wind, Droplets, Thermometer } from 'lucide-react';
import type { WeatherData } from '../services/weatherApi';
import {
  celsiusToFahrenheit,
  getTemperatureColor,
  getTemperatureGlow,
  getWeatherInfo,
} from '../services/weatherApi';

interface WeatherDisplayProps {
  data: WeatherData;
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({ data }) => {
  const { location, current } = data;
  const tempC = current.temperature;
  const tempF = celsiusToFahrenheit(tempC);
  const feelsLikeC = current.feelsLike;
  const feelsLikeF = celsiusToFahrenheit(feelsLikeC);
  const tempColor = getTemperatureColor(tempC);
  const glowClass = getTemperatureGlow(tempC);
  const weatherInfo = getWeatherInfo(current.weatherCode);

  return (
    <div className="glass-card-bright rounded-3xl p-6 md:p-8 animate-slide-up w-full">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        {/* Left: Location + Main Temp */}
        <div className="flex-1">
          {/* Location */}
          <div className="flex items-center gap-2 mb-4">
            <div
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: tempColor }}
            />
            <span className="text-sm font-medium" style={{ color: 'oklch(0.70 0.04 240)' }}>
              {location.name}, {location.country}
            </span>
          </div>

          {/* Weather condition */}
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl">{weatherInfo.emoji}</span>
            <span className="text-lg font-medium" style={{ color: 'oklch(0.80 0.04 240)' }}>
              {weatherInfo.label}
            </span>
          </div>

          {/* Main temperature */}
          <div className="flex items-end gap-4">
            <div
              className={`temp-display text-8xl md:text-9xl ${glowClass}`}
              style={{ color: tempColor }}
            >
              {Math.round(tempC)}°
            </div>
            <div className="flex flex-col gap-1 mb-3">
              <span
                className="text-2xl font-bold"
                style={{ color: 'oklch(0.65 0.04 240)' }}
              >
                C
              </span>
              <div
                className="text-xl font-semibold"
                style={{ color: 'oklch(0.55 0.04 240)' }}
              >
                {Math.round(tempF)}°F
              </div>
            </div>
          </div>
        </div>

        {/* Right: Stats */}
        <div className="flex flex-row md:flex-col gap-4 md:gap-5">
          {/* Feels like */}
          <div
            className="flex-1 md:flex-none rounded-2xl p-4"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Thermometer className="w-4 h-4" style={{ color: '#22d3ee' }} />
              <span className="text-xs font-medium" style={{ color: 'oklch(0.60 0.04 240)' }}>
                Feels Like
              </span>
            </div>
            <div className="text-xl font-bold" style={{ color: getTemperatureColor(feelsLikeC) }}>
              {Math.round(feelsLikeC)}°C
            </div>
            <div className="text-sm" style={{ color: 'oklch(0.55 0.04 240)' }}>
              {Math.round(feelsLikeF)}°F
            </div>
          </div>

          {/* Wind */}
          <div
            className="flex-1 md:flex-none rounded-2xl p-4"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Wind className="w-4 h-4" style={{ color: '#a855f7' }} />
              <span className="text-xs font-medium" style={{ color: 'oklch(0.60 0.04 240)' }}>
                Wind
              </span>
            </div>
            <div className="text-xl font-bold" style={{ color: 'oklch(0.85 0.04 240)' }}>
              {Math.round(current.windSpeed)}
            </div>
            <div className="text-sm" style={{ color: 'oklch(0.55 0.04 240)' }}>
              km/h
            </div>
          </div>

          {/* Humidity */}
          <div
            className="flex-1 md:flex-none rounded-2xl p-4"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Droplets className="w-4 h-4" style={{ color: '#38bdf8' }} />
              <span className="text-xs font-medium" style={{ color: 'oklch(0.60 0.04 240)' }}>
                Humidity
              </span>
            </div>
            <div className="text-xl font-bold" style={{ color: 'oklch(0.85 0.04 240)' }}>
              {current.humidity}%
            </div>
            <div className="text-sm" style={{ color: 'oklch(0.55 0.04 240)' }}>
              relative
            </div>
          </div>
        </div>
      </div>

      {/* Thermometer icon decorative */}
      <div className="absolute top-4 right-4 opacity-10 pointer-events-none hidden lg:block">
        <img
          src="/assets/generated/thermometer-icon.dim_256x256.png"
          alt=""
          className="w-16 h-16 object-contain"
        />
      </div>
    </div>
  );
};

export default WeatherDisplay;
