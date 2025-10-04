/* eslint-disable import/no-unresolved */
import { WEATHER_API_KEY } from "@/constants";
import axios from "axios";
import * as Location from "expo-location";
import { useState } from "react";

type Weather = any;

export default function useWeather() {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchWeather(city?: string, coords?: { lat: number; lon: number }) {
    setLoading(true);
    setError(null);

    try {
      let url: string;

      if (coords) {
        url = `https://api.openweathermap.org/data/2.5/weather?lat=${coords.lat}&lon=${coords.lon}&appid=${WEATHER_API_KEY}&units=metric`;
      } else if (city) {
        url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${WEATHER_API_KEY}&units=metric`;
      } else {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          setError("Permission to access location was denied");
          setWeather(null);
          return;
        }
        const loc = await Location.getCurrentPositionAsync({});
        const { latitude, longitude } = loc.coords;
        url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${WEATHER_API_KEY}&units=metric`;
      }

      const res = await axios.get(url);
      setWeather(res.data);
    } catch (e: any) {
      setError(e?.response?.data?.message ?? "Failed to fetch weather");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  return { weather, loading, error, fetchWeather };
}
