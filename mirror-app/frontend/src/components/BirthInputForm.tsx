import { useState } from 'react';
import { BirthData } from '../types';
import { CitySearch } from './CitySearch';
import { City } from '../data/cities';

interface Props {
  onSubmit: (data: BirthData) => void;
  isLoading: boolean;
}

export function BirthInputForm({ onSubmit, isLoading }: Props) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [cityInput, setCityInput] = useState('');
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [useCurrentLocation, setUseCurrentLocation] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const handleCitySelect = (city: City) => {
    setSelectedCity(city);
    setLocationError(null);
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation not supported");
      return;
    }

    setUseCurrentLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        // Estimate timezone from longitude
        const tz = Math.round(longitude / 15);
        setSelectedCity({
          name: "Current Location",
          country: "",
          lat: latitude,
          lng: longitude,
          tz: tz,
        });
        setCityInput("📍 Current Location");
        setUseCurrentLocation(false);
      },
      (error) => {
        setLocationError("Couldn't get location");
        setUseCurrentLocation(false);
      }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!date || !time) {
      alert('Please enter date and time');
      return;
    }
    
    if (!selectedCity) {
      alert('Please select a birth place');
      return;
    }

    onSubmit({
      date: new Date(date),
      time,
      timeIsApproximate: false,
      place: cityInput,
      latitude: selectedCity.lat,
      longitude: selectedCity.lng,
      timezone: selectedCity.tz,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
            <span className="text-2xl">🪞</span>
          </div>
          <h1 className="text-2xl font-light text-white mb-2">Mirror</h1>
          <p className="text-[var(--color-text-secondary)] text-sm">A reflection, not a coach</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Date */}
          <div>
            <label className="block text-sm text-[var(--color-text-secondary)] mb-2">
              Birth Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full"
              required
            />
          </div>

          {/* Time */}
          <div>
            <label className="block text-sm text-[var(--color-text-secondary)] mb-2">
              Birth Time
              <span className="text-[var(--color-text-muted)] ml-1">(as accurate as possible)</span>
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full"
              required
            />
          </div>

          {/* City Search */}
          <div>
            <label className="block text-sm text-[var(--color-text-secondary)] mb-2">
              Birth Place
            </label>
            <CitySearch
              value={cityInput}
              onChange={setCityInput}
              onSelect={handleCitySelect}
            />
            
            {/* Use current location button */}
            <button
              type="button"
              onClick={handleUseLocation}
              disabled={useCurrentLocation}
              className="mt-2 text-xs text-violet-400 hover:text-violet-300 transition-colors flex items-center gap-1"
            >
              {useCurrentLocation ? (
                <>
                  <span className="loading-dots"><span>●</span><span>●</span><span>●</span></span>
                  Getting location...
                </>
              ) : (
                <>📍 Use current location</>
              )}
            </button>
            
            {locationError && (
              <p className="text-xs text-red-400 mt-1">{locationError}</p>
            )}
          </div>

          {/* Selected location display */}
          {selectedCity && (
            <div className="text-sm text-[var(--color-text-muted)] bg-[var(--color-bg-secondary)] rounded-lg px-3 py-2">
              <div className="flex justify-between">
                <span>📍 {selectedCity.name}{selectedCity.country && `, ${selectedCity.country}`}</span>
                <span className="text-xs">UTC{selectedCity.tz >= 0 ? '+' : ''}{selectedCity.tz}</span>
              </div>
              <div className="text-xs mt-1 text-[var(--color-text-muted)]">
                {selectedCity.lat.toFixed(4)}°, {selectedCity.lng.toFixed(4)}°
              </div>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading || !date || !time || !selectedCity}
            className="w-full py-3 px-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-lg font-medium hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all mt-8"
          >
            {isLoading ? (
              <span className="loading-dots">
                <span>●</span> <span>●</span> <span>●</span>
              </span>
            ) : (
              'Begin'
            )}
          </button>
        </form>

        <p className="text-center text-xs text-[var(--color-text-muted)] mt-8">
          Your data stays on your device.
        </p>
      </div>
    </div>
  );
}