import React, { useState, useMemo } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { ALTAI_CITIES, generateHistoricalMockData, formatDate } from "@/lib/weatherUtils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { BarChart3, TrendingUp, TrendingDown, Minus, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

function StatCard({ label, value, unit, trend, trendLabel }) {
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
  const trendColor = trend === "up" ? "text-chart-5" : trend === "down" ? "text-primary" : "text-muted-foreground";

  return (
    <Card>
      <CardContent className="p-4">
        <p className="text-xs text-muted-foreground font-medium">{label}</p>
        <p className="text-xl font-bold mt-1 tabular-nums">
          {value}<span className="text-sm font-normal text-muted-foreground ml-1">{unit}</span>
        </p>
        {trendLabel && (
          <div className={`flex items-center gap-1 mt-1 ${trendColor}`}>
            <TrendIcon className="w-3 h-3" />
            <span className="text-xs">{trendLabel}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function Analytics() {
  const [selectedCity, setSelectedCity] = useState("Барнаул");
  const [period, setPeriod] = useState("30");

  const { data: readings = [], isLoading } = useQuery({
    queryKey: ["analytics-readings", selectedCity],
    queryFn: () => base44.entities.WeatherReading.filter({ city: selectedCity }, "-timestamp", 100),
  });

  const chartData = useMemo(() => {
    const data = readings.length > 5
      ? readings.slice().reverse()
      : generateHistoricalMockData(selectedCity, parseInt(period));
    return data.slice(-parseInt(period));
  }, [readings, selectedCity, period]);

  const stats = useMemo(() => {
    if (chartData.length === 0) return null;
    const temps = chartData.map(d => d.temperature);
    const humid = chartData.map(d => d.humidity);
    const press = chartData.map(d => d.pressure);
    const winds = chartData.map(d => d.wind_speed);

    const avg = arr => (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1);
    const min = arr => Math.min(...arr).toFixed(1);
    const max = arr => Math.max(...arr).toFixed(1);

    const tempTrend = temps.length > 1
      ? temps[temps.length - 1] > temps[0] ? "up" : temps[temps.length - 1] < temps[0] ? "down" : "flat"
      : "flat";

    return {
      avgTemp: avg(temps), minTemp: min(temps), maxTemp: max(temps), tempTrend,
      avgHumid: avg(humid), minHumid: min(humid), maxHumid: max(humid),
      avgPress: avg(press), minPress: min(press), maxPress: max(press),
      avgWind: avg(winds), maxWind: max(winds),
    };
  }, [chartData]);

  const comparisonData = useMemo(() => {
    return chartData.map(d => ({
      date: formatDate(d.timestamp),
      temperature: d.temperature,
      humidity: d.humidity,
    }));
  }, [chartData]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <BarChart3 className="w-7 h-7 text-primary" />
            Аналитика
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Статистический анализ метеорологических данных
          </p>
        </div>
        <div className="flex gap-3">
          <Select value={selectedCity} onValueChange={setSelectedCity}>
            <SelectTrigger className="w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ALTAI_CITIES.map(c => (
                <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-36">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">7 дней</SelectItem>
              <SelectItem value="14">14 дней</SelectItem>
              <SelectItem value="30">30 дней</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stats */}
      {isLoading || !stats ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1,2,3,4].map(i => <Skeleton key={i} className="h-24 rounded-xl" />)}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Средняя температура" value={stats.avgTemp} unit="°C" trend={stats.tempTrend} trendLabel="тренд за период" />
            <StatCard label="Мин / Макс темп." value={`${stats.minTemp} / ${stats.maxTemp}`} unit="°C" />
            <StatCard label="Средняя влажность" value={stats.avgHumid} unit="%" />
            <StatCard label="Макс. ветер" value={stats.maxWind} unit="м/с" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Среднее давление" value={stats.avgPress} unit="гПа" />
            <StatCard label="Мин / Макс давление" value={`${stats.minPress} / ${stats.maxPress}`} unit="гПа" />
            <StatCard label="Средний ветер" value={stats.avgWind} unit="м/с" />
            <StatCard label="Мин / Макс влажн." value={`${stats.minHumid} / ${stats.maxHumid}`} unit="%" />
          </div>
        </>
      )}

      {/* Combined Chart */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Температура и влажность — {selectedCity}</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={comparisonData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} tickLine={false} />
                <YAxis yAxisId="temp" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="humid" orientation="right" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }}
                  formatter={(value, name) => [
                    `${value}${name === "temperature" ? "°C" : "%"}`,
                    name === "temperature" ? "Температура" : "Влажность"
                  ]}
                />
                <Legend formatter={(value) => value === "temperature" ? "Температура" : "Влажность"} />
                <Line yAxisId="temp" type="monotone" dataKey="temperature" stroke="hsl(var(--chart-5))" strokeWidth={2} dot={false} />
                <Line yAxisId="humid" type="monotone" dataKey="humidity" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Bar Chart by date */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Распределение температуры — {selectedCity}</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} unit="°" />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }}
                  formatter={(v) => [`${v}°C`, "Температура"]}
                />
                <Bar dataKey="temperature" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} maxBarSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}