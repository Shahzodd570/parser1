import React, { useState, useEffect, useCallback } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ALTAI_CITIES, fetchRealWeatherData, generateHistoricalMockData } from "@/lib/weatherUtils";
import WeatherCard from "@/components/dashboard/WeatherCard";
import StatsOverview from "@/components/dashboard/StatsOverview";
import TemperatureChart from "@/components/dashboard/TemperatureChart";
import HumidityChart from "@/components/dashboard/HumidityChart";
import PressureChart from "@/components/dashboard/PressureChart";
import { Button } from "@/components/ui/button";
import { RefreshCw, CloudSun } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const [selectedCity, setSelectedCity] = useState("Барнаул");
  const [currentWeather, setCurrentWeather] = useState({});
  const [isRefreshing, setIsRefreshing] = useState(false);
  const queryClient = useQueryClient();

  // Fetch stored readings for the selected city
  const { data: storedReadings = [], isLoading: isLoadingStored } = useQuery({
    queryKey: ["weather-readings", selectedCity],
    queryFn: () => base44.entities.WeatherReading.filter({ city: selectedCity }, "-timestamp", 50),
  });

  // Generate and fetch current weather for all cities
  const fetchCurrentWeather = useCallback(async () => {
    setIsRefreshing(true);
    const weatherMap = {};
    const newReadings = [];

    for (const city of ALTAI_CITIES) {
      const data = await fetchRealWeatherData(city);
      weatherMap[city.name] = data;
      newReadings.push(data);
    }

    setCurrentWeather(weatherMap);

    // Store new readings
    await base44.entities.WeatherReading.bulkCreate(newReadings);
    queryClient.invalidateQueries({ queryKey: ["weather-readings"] });
    setIsRefreshing(false);
  }, [queryClient]);

  // Initial fetch
  useEffect(() => {
    fetchCurrentWeather();
  }, []);

  // Auto-refresh every 5 minutes
  useEffect(() => {
    const interval = setInterval(fetchCurrentWeather, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchCurrentWeather]);

  // Combine stored + mock historical for charts
  const chartData = storedReadings.length > 5
    ? storedReadings.slice().reverse()
    : generateHistoricalMockData(selectedCity, 30);

  const allCurrentReadings = Object.values(currentWeather);
  const isLoading = Object.keys(currentWeather).length === 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <CloudSun className="w-7 h-7 text-primary" />
            Метеоданные Алтайского края
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Текущие показатели и тренды погодных условий
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={fetchCurrentWeather}
          disabled={isRefreshing}
          className="self-start"
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
          Обновить
        </Button>
      </div>

      {/* Stats Overview */}
      {isLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1,2,3,4].map((i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
      ) : (
        <StatsOverview readings={allCurrentReadings} />
      )}

      {/* City Weather Cards */}
      <div>
        <h2 className="text-sm font-medium text-muted-foreground mb-3">
          Города Алтайского края
        </h2>
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1,2,3,4].map((i) => (
              <Skeleton key={i} className="h-36 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ALTAI_CITIES.map((city) => (
              <WeatherCard
                key={city.name}
                data={currentWeather[city.name]}
                isActive={selectedCity === city.name}
                onClick={() => setSelectedCity(city.name)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TemperatureChart data={chartData} city={selectedCity} />
        <HumidityChart data={chartData} city={selectedCity} />
      </div>
      <PressureChart data={chartData} city={selectedCity} />
    </div>
  );
}