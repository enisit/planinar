export type Weather = {
  temperature: number;
  windSpeed: number;
  code: number;
  time: string;
};

type ForecastResponse = {
  current: {
    time: string;
    temperature_2m: number;
    wind_speed_10m: number;
    weather_code: number;
  };
};

export async function fetchWeather(
  latitude: number,
  longitude: number,
): Promise<Weather> {
  const url =
    "https://api.open-meteo.com/v1/forecast" +
    `?latitude=${latitude}&longitude=${longitude}` +
    "&current=temperature_2m,wind_speed_10m,weather_code" +
    "&timezone=Europe%2FSarajevo";

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather request failed with status ${response.status}`);
  }

  const json: ForecastResponse = await response.json();
  return {
    temperature: json.current.temperature_2m,
    windSpeed: json.current.wind_speed_10m,
    code: json.current.weather_code,
    time: json.current.time,
  };
}
