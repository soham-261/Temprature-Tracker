export interface GeoLocation {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface CurrentWeather {
  temperature: number;
  feelsLike: number;
  weatherCode: number;
  windSpeed: number;
  humidity: number;
  time: string;
}

export interface HourlyData {
  time: string[];
  temperature: number[];
  feelsLike: number[];
}

export interface WeatherData {
  location: GeoLocation;
  current: CurrentWeather;
  hourly: HourlyData;
}

export const WEATHER_CODE_MAP: Record<number, { label: string; emoji: string }> = {
  0: { label: 'Clear Sky', emoji: '☀️' },
  1: { label: 'Mainly Clear', emoji: '🌤️' },
  2: { label: 'Partly Cloudy', emoji: '⛅' },
  3: { label: 'Overcast', emoji: '☁️' },
  45: { label: 'Foggy', emoji: '🌫️' },
  48: { label: 'Icy Fog', emoji: '🌫️' },
  51: { label: 'Light Drizzle', emoji: '🌦️' },
  53: { label: 'Drizzle', emoji: '🌦️' },
  55: { label: 'Heavy Drizzle', emoji: '🌧️' },
  61: { label: 'Light Rain', emoji: '🌧️' },
  63: { label: 'Rain', emoji: '🌧️' },
  65: { label: 'Heavy Rain', emoji: '🌧️' },
  71: { label: 'Light Snow', emoji: '🌨️' },
  73: { label: 'Snow', emoji: '❄️' },
  75: { label: 'Heavy Snow', emoji: '❄️' },
  77: { label: 'Snow Grains', emoji: '🌨️' },
  80: { label: 'Light Showers', emoji: '🌦️' },
  81: { label: 'Showers', emoji: '🌧️' },
  82: { label: 'Heavy Showers', emoji: '⛈️' },
  85: { label: 'Snow Showers', emoji: '🌨️' },
  86: { label: 'Heavy Snow Showers', emoji: '❄️' },
  95: { label: 'Thunderstorm', emoji: '⛈️' },
  96: { label: 'Thunderstorm w/ Hail', emoji: '⛈️' },
  99: { label: 'Thunderstorm w/ Heavy Hail', emoji: '⛈️' },
};

export async function geocodeCity(cityName: string): Promise<GeoLocation> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to geocode city');
  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error(`City "${cityName}" not found`);
  }
  const r = data.results[0];
  return {
    name: r.name,
    country: r.country || '',
    latitude: r.latitude,
    longitude: r.longitude,
    timezone: r.timezone || 'auto',
  };
}

export async function fetchWeather(location: GeoLocation): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: location.latitude.toString(),
    longitude: location.longitude.toString(),
    current: 'temperature_2m,apparent_temperature,weather_code,wind_speed_10m,relative_humidity_2m',
    hourly: 'temperature_2m,apparent_temperature',
    timezone: location.timezone || 'auto',
    forecast_days: '1',
  });

  const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch weather data');
  const data = await response.json();

  const current: CurrentWeather = {
    temperature: data.current.temperature_2m,
    feelsLike: data.current.apparent_temperature,
    weatherCode: data.current.weather_code,
    windSpeed: data.current.wind_speed_10m,
    humidity: data.current.relative_humidity_2m,
    time: data.current.time,
  };

  const hourly: HourlyData = {
    time: data.hourly.time,
    temperature: data.hourly.temperature_2m,
    feelsLike: data.hourly.apparent_temperature,
  };

  return { location, current, hourly };
}

export async function fetchWeatherByCity(cityName: string): Promise<WeatherData> {
  const location = await geocodeCity(cityName);
  return fetchWeather(location);
}

export function celsiusToFahrenheit(celsius: number): number {
  return (celsius * 9) / 5 + 32;
}

export function getTemperatureColor(celsius: number): string {
  if (celsius <= -10) return '#38bdf8';
  if (celsius <= 0) return '#22d3ee';
  if (celsius <= 10) return '#34d399';
  if (celsius <= 20) return '#a3e635';
  if (celsius <= 28) return '#fbbf24';
  if (celsius <= 35) return '#f97316';
  return '#ef4444';
}

export function getTemperatureGlow(celsius: number): string {
  if (celsius <= 10) return 'glow-cyan';
  if (celsius <= 25) return '';
  if (celsius <= 35) return 'glow-amber';
  return 'glow-red';
}

export function getWeatherInfo(code: number): { label: string; emoji: string } {
  return WEATHER_CODE_MAP[code] || { label: 'Unknown', emoji: '🌡️' };
}
