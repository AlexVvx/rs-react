import { OpenMeteoResult } from './useWeatherForecast';

type WeatherForecastProps = {
  weatherForecast: Array<OpenMeteoResult>;
};

export function WeatherCard({ weatherForecast }: WeatherForecastProps) {
  return weatherForecast?.length ? (
    <div className="weather-card">{JSON.stringify(weatherForecast[0])}</div>
  ) : (
    ''
  );
}
