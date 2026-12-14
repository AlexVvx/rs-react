import { useEffect, useState } from 'react';

export interface OpenMeteoResult {
  name: string;
}
export function useWeatherForecast() {
  const [cityList, setCityList] = useState<Record<string, OpenMeteoResult[] | null>>({});
  const [currentCity, setCurrentCity] = useState<string>('');
  function addCity(city: string) {
    setCityList((prev) => ({
      ...prev,
      [city]: null,
    }));
    setCurrentCity(city);
  }

  function addCityForecast(city: string, forecast: OpenMeteoResult[]) {
    setCityList((prev) => ({
      ...prev,
      [city]: forecast,
    }));
  }

  async function fetchWeatherForecast(city: string) {
    setWeatherForecastLoading({ loading: true, loaded: false });
    try {
      const weatherForecastFetched = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`,
      );
      setWeatherForecastLoading({ loading: false, loaded: true });
      addCityForecast(currentCity, (await weatherForecastFetched.json()).results);
    } catch (error) {
      setWeatherForecastLoading({ loading: false, loaded: true, error });
    }
  }

  const [weatherForecastLoading, setWeatherForecastLoading] = useState<{
    loading: boolean;
    loaded: boolean;
    error?: unknown;
  }>({ loading: false, loaded: false });

  useEffect(() => {
    fetchWeatherForecast(currentCity);
  }, [currentCity]);

  return {
    addCity,
    weatherForecastLoading: weatherForecastLoading.loading,
    weatherForecast: cityList[currentCity],
  };
}
