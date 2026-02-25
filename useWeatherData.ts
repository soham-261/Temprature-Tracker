import { useState, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchWeatherByCity, type WeatherData } from '../services/weatherApi';

export function useWeatherData() {
  const [cityInput, setCityInput] = useState('');
  const [activeCity, setActiveCity] = useState<string | null>(null);

  const weatherQuery = useQuery<WeatherData, Error>({
    queryKey: ['weather', activeCity],
    queryFn: () => {
      if (!activeCity) throw new Error('No city selected');
      return fetchWeatherByCity(activeCity);
    },
    enabled: !!activeCity,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });

  const searchCity = useCallback((city: string) => {
    const trimmed = city.trim();
    if (trimmed) {
      setActiveCity(trimmed);
    }
  }, []);

  return {
    cityInput,
    setCityInput,
    activeCity,
    searchCity,
    weatherData: weatherQuery.data,
    isLoading: weatherQuery.isLoading,
    isError: weatherQuery.isError,
    error: weatherQuery.error,
    refetch: weatherQuery.refetch,
  };
}
