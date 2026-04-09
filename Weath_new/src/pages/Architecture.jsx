import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Map, Monitor, Server, Database, Cloud, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const layers = [
  {
    title: "Клиентская часть (Frontend)",
    icon: Monitor,
    color: "bg-primary/10 text-primary border-primary/20",
    techs: ["React", "Tailwind CSS", "Recharts"],
    modules: [
      { name: "Главная панель", desc: "Отображение текущих метеоданных и графиков" },
      { name: "Аналитика", desc: "Статистический анализ и фильтрация данных" },
      { name: "Источники данных", desc: "Информация об используемых API" },
      { name: "Визуализация", desc: "Построение графиков и диаграмм" },
    ],
  },
  {
    title: "Серверная часть (Backend)",
    icon: Server,
    color: "bg-accent/10 text-accent border-accent/20",
    techs: ["Base44 Platform", "REST API", "SDK"],
    modules: [
      { name: "API маршруты", desc: "Обработка запросов от клиентской части" },
      { name: "Сбор данных", desc: "Периодический опрос внешних API" },
      { name: "Обработка данных", desc: "Валидация и нормализация полученных данных" },
      { name: "Аутентификация", desc: "Управление доступом пользователей" },
    ],
  },
  {
    title: "Внешние API",
    icon: Cloud,
    color: "bg-chart-3/10 text-chart-3 border-chart-3/20",
    techs: ["OpenWeatherMap", "REST", "JSON"],
    modules: [
      { name: "Current Weather", desc: "Текущие метеоданные по координатам" },
      { name: "Forecast", desc: "Прогноз погоды на 5 дней" },
      { name: "Historical", desc: "Архивные метеорологические данные" },
    ],
  },
  {
    title: "База данных",
    icon: Database,
    color: "bg-chart-4/10 text-chart-4 border-chart-4/20",
    techs: ["NoSQL", "Entities", "Time-series"],
    modules: [
      { name: "WeatherReading", desc: "Хранение метеорологических показаний" },
      { name: "User", desc: "Данные пользователей системы" },
      { name: "Индексы", desc: "Оптимизация запросов по городу и времени" },
    ],
  },
];

export default function Architecture() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Map className="w-7 h-7 text-primary" />
          Архитектура системы
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Структура и компоненты информационной системы сбора и анализа метеоданных
        </p>
      </div>

      {/* Architecture Diagram */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Схема взаимодействия компонентов</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col lg:flex-row items-stretch gap-4">
            {layers.map((layer, i) => (
              <React.Fragment key={layer.title}>
                <div className={`flex-1 rounded-xl border-2 p-5 ${layer.color}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <layer.icon className="w-5 h-5" />
                    <h3 className="font-semibold text-sm">{layer.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {layer.techs.map(t => (
                      <Badge key={t} variant="outline" className="text-[10px]">{t}</Badge>
                    ))}
                  </div>
                  <div className="space-y-2">
                    {layer.modules.map(m => (
                      <div key={m.name} className="bg-background/80 rounded-lg p-2.5">
                        <p className="text-xs font-medium">{m.name}</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{m.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                {i < layers.length - 1 && (
                  <div className="flex items-center justify-center lg:flex-col">
                    <ArrowRight className="w-5 h-5 text-muted-foreground rotate-90 lg:rotate-0" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Module Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {layers.map((layer) => (
          <Card key={layer.title}>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <layer.icon className="w-4 h-4 text-primary" />
                {layer.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {layer.modules.map((m) => (
                  <div key={m.name} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium">{m.name}</p>
                      <p className="text-xs text-muted-foreground">{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-border">
                {layer.techs.map(t => (
                  <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Data Flow Description */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Описание потока данных</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm max-w-none text-muted-foreground">
            <ol className="space-y-3 list-decimal pl-5">
              <li>
                <strong className="text-foreground">Инициация запроса:</strong> Клиентское приложение периодически (каждые 5 минут) 
                инициирует запрос на обновление метеорологических данных для всех городов Алтайского края.
              </li>
              <li>
                <strong className="text-foreground">Сбор данных:</strong> Серверная часть обращается к OpenWeatherMap API 
                для получения актуальных метеоданных по координатам каждого города.
              </li>
              <li>
                <strong className="text-foreground">Обработка и сохранение:</strong> Полученные данные нормализуются, 
                валидируются и сохраняются в базу данных с временной меткой для формирования временных рядов.
              </li>
              <li>
                <strong className="text-foreground">Визуализация:</strong> Данные из базы данных загружаются в клиентское 
                приложение и отображаются в виде карточек, графиков и аналитических отчётов.
              </li>
              <li>
                <strong className="text-foreground">Аналитика:</strong> Модуль аналитики вычисляет статистические показатели 
                (средние, минимальные, максимальные значения) и строит графики трендов за выбранный период.
              </li>
            </ol>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}