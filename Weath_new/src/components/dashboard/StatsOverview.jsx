import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Thermometer, Droplets, Gauge, Wind } from "lucide-react";

const statConfigs = [
  { key: "temperature", label: "Температура", icon: Thermometer, unit: "°C", colorClass: "text-chart-5 bg-chart-5/10" },
  { key: "humidity", label: "Влажность", icon: Droplets, unit: "%", colorClass: "text-primary bg-primary/10" },
  { key: "pressure", label: "Давление", icon: Gauge, unit: "гПа", colorClass: "text-accent bg-accent/10" },
  { key: "wind_speed", label: "Ветер", icon: Wind, unit: "м/с", colorClass: "text-chart-3 bg-chart-3/10" },
];

export default function StatsOverview({ readings }) {
  if (!readings || readings.length === 0) return null;

  const stats = statConfigs.map((cfg) => {
    const values = readings.map((r) => r[cfg.key]).filter((v) => v != null);
    const avg = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;
    const min = values.length ? Math.min(...values) : 0;
    const max = values.length ? Math.max(...values) : 0;
    return { ...cfg, avg: avg.toFixed(1), min: min.toFixed(1), max: max.toFixed(1) };
  });

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s) => (
        <Card key={s.key} className="overflow-hidden">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg ${s.colorClass}`}>
                <s.icon className="w-4 h-4" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">{s.label}</span>
            </div>
            <p className="text-2xl font-semibold tabular-nums">
              {s.key === "temperature" && Number(s.avg) > 0 ? "+" : ""}{s.avg}
              <span className="text-sm font-normal text-muted-foreground ml-1">{s.unit}</span>
            </p>
            <div className="flex gap-3 mt-2 text-xs text-muted-foreground">
              <span>мин: {s.min}</span>
              <span>макс: {s.max}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}