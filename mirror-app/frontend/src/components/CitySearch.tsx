import { useState, useRef, useEffect } from 'react';
import { searchCities, City } from '../data/cities';

interface Props {
  onSelect: (city: City) => void;
  value: string;
  onChange: (value: string) => void;
}

export function CitySearch({ onSelect, value, onChange }: Props) {
  const [results, setResults] = useState<City[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Search as user types
  useEffect(() => {
    if (value.length < 2) {
      setResults([]);
      return;
    }

    // First check bundled cities
    const bundled = searchCities(value);
    if (bundled.length > 0) {
      setResults(bundled);
      setIsOpen(true);
      return;
    }

    // If no bundled results, try API (debounced)
    setIsSearching(true);
    const timeout = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(value)}&limit=5`,
          { headers: { 'User-Agent': 'MirrorApp/1.0' } }
        );
        const data = await res.json();
        
        const apiResults: City[] = data.map((item: any) => ({
          name: item.display_name.split(',')[0],
          country: item.display_name.split(',').slice(-1)[0]?.trim() || '',
          lat: parseFloat(item.lat),
          lng: parseFloat(item.lon),
          tz: Math.round(parseFloat(item.lon) / 15), // Rough timezone estimate
        }));
        
        setResults(apiResults);
        setIsOpen(apiResults.length > 0);
      } catch (err) {
        console.error('Geocoding error:', err);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timeout);
  }, [value]);

  const handleSelect = (city: City) => {
    onChange(`${city.name}, ${city.country}`);
    onSelect(city);
    setIsOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => results.length > 0 && setIsOpen(true)}
        placeholder="Type city name..."
        className="w-full"
        autoComplete="off"
      />
      
      {isSearching && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          <span className="loading-dots text-xs text-[var(--color-text-muted)]">
            <span>●</span><span>●</span><span>●</span>
          </span>
        </div>
      )}

      {isOpen && results.length > 0 && (
        <ul className="absolute z-50 w-full mt-1 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {results.map((city, i) => (
            <li key={`${city.name}-${city.country}-${i}`}>
              <button
                type="button"
                onClick={() => handleSelect(city)}
                className="w-full px-4 py-2.5 text-left text-sm hover:bg-[var(--color-bg-tertiary)] transition-colors flex justify-between items-center"
              >
                <span className="text-[var(--color-text-primary)]">{city.name}</span>
                <span className="text-[var(--color-text-muted)] text-xs">{city.country}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}