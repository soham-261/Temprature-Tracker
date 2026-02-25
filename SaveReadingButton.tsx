import React from 'react';
import { BookmarkPlus, Check, Loader2 } from 'lucide-react';
import type { WeatherData } from '../services/weatherApi';
import { useAddReading } from '../hooks/useQueries';

interface SaveReadingButtonProps {
  weatherData: WeatherData | undefined;
}

const SaveReadingButton: React.FC<SaveReadingButtonProps> = ({ weatherData }) => {
  const addReading = useAddReading();

  const handleSave = async () => {
    if (!weatherData) return;
    await addReading.mutateAsync({
      location: `${weatherData.location.name}, ${weatherData.location.country}`,
      temperature: weatherData.current.temperature,
      unit: 'C',
    });
  };

  const isDisabled = !weatherData || addReading.isPending;

  return (
    <button
      onClick={handleSave}
      disabled={isDisabled}
      className="flex items-center gap-2.5 px-6 py-3 rounded-2xl font-semibold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
      style={{
        background: addReading.isSuccess
          ? 'linear-gradient(135deg, #34d399, #10b981)'
          : 'linear-gradient(135deg, #f97316, #ef4444)',
        color: '#080c1a',
        boxShadow: addReading.isSuccess
          ? '0 4px 20px rgba(52, 211, 153, 0.4)'
          : '0 4px 20px rgba(249, 115, 22, 0.4)',
      }}
    >
      {addReading.isPending ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : addReading.isSuccess ? (
        <Check className="w-4 h-4" />
      ) : (
        <BookmarkPlus className="w-4 h-4" />
      )}
      {addReading.isPending
        ? 'Saving...'
        : addReading.isSuccess
        ? 'Saved!'
        : 'Save Reading'}
    </button>
  );
};

export default SaveReadingButton;
