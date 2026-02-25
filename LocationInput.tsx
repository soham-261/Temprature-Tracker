import React, { useState, KeyboardEvent } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';

interface LocationInputProps {
  cityInput: string;
  setCityInput: (val: string) => void;
  onSearch: (city: string) => void;
  isLoading: boolean;
}

const QUICK_CITIES = ['New York', 'London', 'Tokyo', 'Paris', 'Sydney', 'Dubai'];

const LocationInput: React.FC<LocationInputProps> = ({
  cityInput,
  setCityInput,
  onSearch,
  isLoading,
}) => {
  const [focused, setFocused] = useState(false);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearch(cityInput);
    }
  };

  return (
    <div className="animate-slide-up w-full max-w-2xl mx-auto">
      {/* Search bar */}
      <div
        className={`glass-card-bright rounded-2xl p-1.5 transition-all duration-300 ${
          focused ? 'ring-2 ring-[oklch(0.72_0.18_195/0.5)] shadow-glow-cyan' : ''
        }`}
      >
        <div className="flex items-center gap-3 px-4 py-3">
          <MapPin className="w-5 h-5 shrink-0" style={{ color: '#22d3ee' }} />
          <input
            type="text"
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search any city worldwide..."
            className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground text-base font-medium"
          />
          <button
            onClick={() => onSearch(cityInput)}
            disabled={isLoading || !cityInput.trim()}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: 'linear-gradient(135deg, #22d3ee, #0ea5e9)',
              color: '#080c1a',
              boxShadow: isLoading ? 'none' : '0 4px 15px rgba(34, 211, 238, 0.4)',
            }}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Search className="w-4 h-4" />
            )}
            <span className="hidden sm:inline">{isLoading ? 'Searching...' : 'Search'}</span>
          </button>
        </div>
      </div>

      {/* Quick city buttons */}
      <div className="flex flex-wrap gap-2 mt-4 justify-center">
        {QUICK_CITIES.map((city) => (
          <button
            key={city}
            onClick={() => {
              setCityInput(city);
              onSearch(city);
            }}
            className="px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 hover:scale-105"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'oklch(0.75 0.04 240)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(34, 211, 238, 0.15)';
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(34, 211, 238, 0.4)';
              (e.currentTarget as HTMLButtonElement).style.color = '#22d3ee';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.06)';
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.1)';
              (e.currentTarget as HTMLButtonElement).style.color = 'oklch(0.75 0.04 240)';
            }}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LocationInput;
