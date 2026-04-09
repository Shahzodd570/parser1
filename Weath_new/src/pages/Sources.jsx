import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Database, Globe, Cloud, Server, Clock, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const sources = [
  {
    name: "OpenWeatherMap API",
    url: "https://openweathermap.org/api",
    description: "Основной источник метеорологических данных. Предоставляет текущие данные о погоде, прогнозы и исторические данные для городов мира.",
    dataTypes: ["Температура", "Влажность", "Давление", "Ветер", "Осадки"],
    status: "active",
    refreshInterval: "5 минут",
    icon: Cloud,
  },
  {
    name: "База данных системы",
    url: null,
    description: "Внутренняя база данных для хранения собранных метеорологических данных в формате временных рядов. Используется для аналитики и построения трендов.",
    dataTypes: ["Временные ряды", "Статистика", "Архив"],
    status: "active",
    refreshInterval: "Непрерывно",
    icon: Database,
  },
];

const apiEndpoints = [
  {
    method: "GET",
    endpoint: "/weather?q={city}",
    description: "Получение текущей погоды для указанного города",
  },
  {
    method: "GET",
    endpoint: "/forecast?q={city}",
    description: "Прогноз погоды на 5 дней",
  },
  {
    method: "GET",
    endpoint: "/history?q={city}&dt={timestamp}",
    description: "Исторические данные (доступны с платной подпиской)",
  },
];

export default function Sources() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Database className="w-7 h-7 text-primary" />
          Источники данных
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Информация об используемых источниках метеорологических данных
        </p>
      </div>

      {/* Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sources.map((source) => (
          <Card key={source.name} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-primary/10">
                    <source.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{source.name}</CardTitle>
                    {source.url && (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline"
                      >
                        {source.url}
                      </a>
                    )}
                  </div>
                </div>
                <Badge variant={source.status === "active" ? "default" : "secondary"}>
                  {source.status === "active" ? "Активен" : "Неактивен"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">{source.description}</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {source.dataTypes.map((dt) => (
                  <Badge key={dt} variant="outline" className="text-xs">
                    {dt}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="w-3.5 h-3.5" />
                Интервал обновления: {source.refreshInterval}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* API Endpoints */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary" />
            API эндпоинты OpenWeatherMap
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {apiEndpoints.map((ep, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <Badge className="shrink-0 text-[10px] mt-0.5">
                  {ep.method}
                </Badge>
                <div>
                  <code className="text-sm font-mono text-foreground">{ep.endpoint}</code>
                  <p className="text-xs text-muted-foreground mt-0.5">{ep.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Data Flow */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Server className="w-5 h-5 text-primary" />
            Процесс сбора данных
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { step: "1", title: "Запрос", desc: "Система отправляет запрос к OpenWeatherMap API для каждого города" },
              { step: "2", title: "Получение", desc: "API возвращает текущие метеоданные в формате JSON" },
              { step: "3", title: "Сохранение", desc: "Данные сохраняются в базу данных с временной меткой" },
              { step: "4", title: "Визуализация", desc: "Данные отображаются на дашборде и в аналитике" },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center mx-auto mb-2">
                  {s.step}
                </div>
                <h4 className="text-sm font-semibold mb-1">{s.title}</h4>
                <p className="text-xs text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Note */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-4 flex items-start gap-3">
          <Shield className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium">Примечание</p>
            <p className="text-xs text-muted-foreground mt-1">
              В текущей версии системы используются моделируемые данные для демонстрации функциональности. 
              Для подключения реального API необходимо указать ключ OpenWeatherMap в переменных окружения.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}