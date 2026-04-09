export const ALTAI_CITIES = [
  { name: "Барнаул", lat: 53.3548, lon: 83.7698 },
  { name: "Бийск", lat: 52.5394, lon: 85.2140 },
  { name: "Рубцовск", lat: 51.5012, lon: 81.2077 },
  { name: "Новоалтайск", lat: 53.3933, lon: 83.9383 },
  { name: "Заринск", lat: 53.7063, lon: 84.9316 },
  { name: "Камень-на-Оби", lat: 53.7914, lon: 81.3540 },
  { name: "Алейск", lat: 52.4922, lon: 82.7794 },
  { name: "Славгород", lat: 52.9980, lon: 78.6458 },
];

const OWM_API_KEY = "986c627887bbc7b913ea1f34e3c74c9b";

export async function fetchRealWeatherData(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${city.lat}&lon=${city.lon}&appid=${OWM_API_KEY}&units=metric&lang=ru`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`OpenWeatherMap error: ${res.status}`);
  const d = await res.json();
  return {
    city: city.name,
    temperature: Math.round(d.main.temp * 10) / 10,
    humidity: d.main.humidity,
    pressure: d.main.pressure,
    wind_speed: Math.round(d.wind.speed * 10) / 10,
    wind_direction: d.wind.deg ?? 0,
    description: d.weather[0]?.description ?? "",
    icon: d.weather[0]?.icon ?? "01d",
    timestamp: new Date().toISOString(),
  };
}

function getRandomDescription() {
  const descriptions = ["ясно", "малооблачно", "переменная облачность", "облачно", "пасмурно", "небольшой дождь", "дождь", "снег", "туман"];
  return descriptions[Math.floor(Math.random() * descriptions.length)];
}

function getRandomIcon() {
  const icons = ["01d", "02d", "03d", "04d", "09d", "10d", "13d", "50d"];
  return icons[Math.floor(Math.random() * icons.length)];
}

export function generateHistoricalMockData(city, days = 30) {
  const data = [];
  const now = new Date();
  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const seasonFactor = Math.sin((date.getMonth() - 3) * Math.PI / 6);
    const baseTemp = 5 + seasonFactor * 20 + (Math.random() - 0.5) * 10;
    data.push({
      city: city,
      temperature: Math.round(baseTemp * 10) / 10,
      humidity: Math.round(50 + Math.sin(i * 0.3) * 20 + (Math.random() - 0.5) * 15),
      pressure: Math.round(1013 + Math.sin(i * 0.5) * 15 + (Math.random() - 0.5) * 8),
      wind_speed: Math.round((3 + Math.random() * 10) * 10) / 10,
      wind_direction: Math.round(Math.random() * 360),
      description: getRandomDescription(),
      icon: getRandomIcon(),
      timestamp: date.toISOString(),
    });
  }
  return data;
}

export function getWeatherEmoji(description) {
  if (!description) return "🌡️";
  const d = description.toLowerCase();
  if (d.includes("ясно")) return "☀️";
  if (d.includes("малооблачно") || d.includes("переменная")) return "⛅";
  if (d.includes("облачно")) return "☁️";
  if (d.includes("пасмурно")) return "🌥️";
  if (d.includes("дождь")) return "🌧️";
  if (d.includes("снег")) return "🌨️";
  if (d.includes("туман")) return "🌫️";
  return "🌡️";
}

export function getWindDirection(degrees) {
  if (degrees == null) return "—";
  const dirs = ["С", "СВ", "В", "ЮВ", "Ю", "ЮЗ", "З", "СЗ"];
  return dirs[Math.round(degrees / 45) % 8];
}

export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("ru-RU", { day: "numeric", month: "short" });
}

export function formatDateTime(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleString("ru-RU", {
    day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"
  });
}