import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Info, Target, CheckCircle2, BookOpen, Code2, BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const features = [
  { title: "Сбор метеоданных", desc: "Автоматический сбор данных о погоде для городов Алтайского края из открытых API", icon: "🌡️" },
  { title: "Хранение данных", desc: "Структурированное хранение данных в формате временных рядов для анализа трендов", icon: "💾" },
  { title: "Визуализация", desc: "Интерактивные графики температуры, влажности, давления и скорости ветра", icon: "📊" },
  { title: "Аналитика", desc: "Статистический анализ с фильтрацией по городам и временным периодам", icon: "📈" },
  { title: "Мониторинг", desc: "Панель реального времени с текущими показателями для всех наблюдаемых городов", icon: "🖥️" },
  { title: "Адаптивный дизайн", desc: "Корректное отображение на устройствах с различным размером экрана", icon: "📱" },
];

const technologies = [
  { name: "React", category: "Frontend" },
  { name: "Tailwind CSS", category: "Стилизация" },
  { name: "Recharts", category: "Графики" },
  { name: "React Router", category: "Маршрутизация" },
  { name: "React Query", category: "Управление данными" },
  { name: "Base44 Platform", category: "Backend" },
  { name: "OpenWeatherMap API", category: "Данные" },
  { name: "Framer Motion", category: "Анимации" },
];

export default function About() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Info className="w-7 h-7 text-primary" />
          О системе
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Информация о дипломном проекте и его функциональности
        </p>
      </div>

      {/* Main Description */}
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/5 p-8">
          <h2 className="text-xl font-bold mb-2">
            Разработка информационной системы сбора и анализа метеорологических данных Алтайского края
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
            Данный проект представляет собой веб-приложение для автоматизированного сбора, хранения и 
            визуального анализа метеорологических данных городов Алтайского края. Система обеспечивает 
            мониторинг погодных условий в реальном времени, построение аналитических графиков и 
            статистическую обработку накопленных данных.
          </p>
        </div>
      </Card>

      {/* Objectives */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Цели проекта
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              "Разработать информационную систему для сбора метеорологических данных из открытых источников",
              "Реализовать модуль хранения данных в формате временных рядов",
              "Создать интерактивную визуализацию метеорологических показателей",
              "Реализовать модуль аналитики с возможностью фильтрации и сравнения данных",
              "Обеспечить удобный пользовательский интерфейс с адаптивным дизайном",
            ].map((goal, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">{goal}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Features */}
      <div>
        <h2 className="text-sm font-medium text-muted-foreground mb-3">Функциональные возможности</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f) => (
            <Card key={f.title}>
              <CardContent className="p-5">
                <span className="text-2xl mb-3 block">{f.icon}</span>
                <h3 className="font-semibold text-sm mb-1">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Technology Stack */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Code2 className="w-5 h-5 text-primary" />
            Технологический стек
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <div key={tech.name} className="flex items-center gap-2 bg-muted/50 rounded-lg px-3 py-2">
                <span className="text-sm font-medium">{tech.name}</span>
                <Badge variant="outline" className="text-[10px]">{tech.category}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Covered Cities */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            Наблюдаемые города
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {["Барнаул", "Бийск", "Рубцовск", "Новоалтайск", "Заринск", "Камень-на-Оби", "Алейск", "Славгород"].map((city) => (
              <div key={city} className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span className="text-sm">{city}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Footer note */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-4 flex items-start gap-3">
          <BookOpen className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium">Дипломный проект</p>
            <p className="text-xs text-muted-foreground mt-1">
              Разработано в рамках выпускной квалификационной работы. 
              Система демонстрирует навыки проектирования и разработки полноценных веб-приложений 
              с использованием современного технологического стека.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}