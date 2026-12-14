import { SearchBar } from './SearchBar';
import { WeatherCard } from './WeatherCard';
import { useWeatherForecast } from './useWeatherForecast';
import { LoadingSpinner } from './LoadingSpinner';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  const { addCity, weatherForecastLoading, weatherForecast } = useWeatherForecast();

  return (
    <main>
      <h1>weather dashboard</h1>
      <SearchBar onSubmit={addCity} />
      <WeatherCard weatherForecast={weatherForecast} />
      <LoadingSpinner show={weatherForecastLoading} />
    </main>
  );
}
