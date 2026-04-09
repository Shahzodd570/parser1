import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { getWeatherEmoji, getWindDirection } from "@/lib/weatherUtils";
import { Droplets, Gauge, Wind, Thermometer } from "lucide-react";

export default function WeatherCard({ data, isActive, onClick }) {
  if (!data) return null;

  return (
    <Card
      className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${
        isActive ? "ring-2 ring-primary shadow-lg" : ""
      }`}
      onClick={onClick}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-semibold text-base">{data.city}</h3>
            <p className="text-xs text-muted-foreground capitalize mt-0.5">
              {getWeatherEmoji(data.description)} {data.description}
            </p>
          </div>
          <span className="text-3xl font-light tabular-nums">
            {data.temperature > 0 ? "+" : ""}{data.temperature}°
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-3 border-t border-border">
          <div className="flex items-center gap-1.5">
            <Droplets className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs text-muted-foreground">{data.humidity}%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-accent" />
            <span className="text-xs text-muted-foreground">{data.pressure}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Wind className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              {data.wind_speed} м/с {getWindDirection(data.wind_direction)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}