export function getDayName(dateString) {
  const date = new Date(dateString);
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  return days[date.getDay()];
}


export const AqiCategory = [
  { name: "Good", min: 0, max: 50, color: "text-green-500" },
  { name: "Moderate", min: 51, max: 100, color: "text-yellow-500" },
  { name: "Unhealthy (SG)", min: 101, max: 150, color: "text-orange-500" },
  { name: "Unhealthy", min: 151, max: 200, color: "text-red-500" },
  { name: "Very Unhealthy", min: 201, max: 300, color: "text-purple-500" },
  { name: "Hazardous", min: 301, max: 500, color: "text-rose-700" },
];

const PM25_2024 = [
  { Il: 0, Ih: 50, BPl: 0.0, BPh: 9.0 },
  { Il: 51, Ih: 100, BPl: 9.1, BPh: 35.4 },
  { Il: 101, Ih: 150, BPl: 35.5, BPh: 55.4 },
  { Il: 151, Ih: 200, BPl: 55.5, BPh: 125.4 },
  { Il: 201, Ih: 300, BPl: 125.5, BPh: 225.4 },
  { Il: 301, Ih: 500, BPl: 225.5, BPh: 500.4 },
];

function calcAqi(Cp, { Il, Ih, BPl, BPh }) {
  return Math.round(((Ih - Il) / (BPh - BPl)) * (Cp - BPl) + Il);
}

export function aqiFromPm25(pm) {
  if (pm == null || Number.isNaN(pm) || pm < 0) return null;
  const bp =
    PM25_2024.find((b) => pm >= b.BPl && pm <= b.BPh) ||
    (pm > 500.4 ? PM25_2024.at(-1) : null);
  return bp ? calcAqi(pm, bp) : null;
}

function aqiFromEpaIndex(idx) {
  const mids = [25, 75, 125, 175, 250, 350];
  const n = Number(idx);
  return n >= 1 && n <= 6 ? mids[n - 1] : null;
}

export function classifyAqi(aqi) {
  if (aqi == null) return { status: "Unknown", color: "text-gray-400" };
  const cat =
    AqiCategory.find((c) => aqi >= c.min && aqi <= c.max) || AqiCategory.at(-1);
  return { status: cat.name, color: cat.color };
}

export function computeAqiFromAirQuality(air) {
  if (!air || typeof air !== "object")
    return { aqi: null, status: "Unknown", color: "text-gray-400" };
  const pm = air.pm2_5 ?? air.pm25 ?? null;
  let aqi = aqiFromPm25(typeof pm === "string" ? parseFloat(pm) : pm);
  if (aqi == null && air["us-epa-index"] != null)
    aqi = aqiFromEpaIndex(air["us-epa-index"]);
  const { status, color } = classifyAqi(aqi);
  return { aqi, status, color };
}

export function buildHourlyDisplay(hoursRaw = [], localNowEpoch = Math.floor(Date.now() / 1000)) {
  const startIdx = Math.max(
    0,
    hoursRaw.findIndex(h => Number(h?.time_epoch) >= localNowEpoch)
  );
  const rotated =
    startIdx > -1
      ? [...hoursRaw.slice(startIdx), ...hoursRaw.slice(0, startIdx)]
      : [...hoursRaw];

  const pickIcon = (h) => {
    const txt = String(h?.condition?.text || "").toLowerCase();
    const day = Number(h?.is_day) === 1;
    if (txt.includes("sunny") || txt.includes("clear")) return day ? "sunny" : "nightlight";
    if (txt.includes("partly") || txt.includes("cloud")) return day ? "partly_cloudy_day" : "nightlight";
    if (txt.includes("rain") || txt.includes("drizzle") || txt.includes("shower")) return day ? "rainy" : "rainy";
    return day ? "cloudy" : "nightlight";
  };

  const pickColor = (icon) => {
    if (icon === "sunny") return "text-yellow-400";
    if (icon === "partly_cloudy_day") return "text-yellow-500";
    if (icon === "rainy") return "text-blue-500";
    if (icon === "cloudy") return "text-gray-400";
    return "text-gray-500";
  };

  const fmtTime = (epochSec) =>
    new Date(epochSec * 1000).toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

  return rotated.slice(0, 24).map((h, i) => {
    const icon = pickIcon(h);
    const color = pickColor(icon);
    const temp = `${Math.round(Number(h?.temp_c ?? 0))}°`;
    const label = i === 0 ? "Now" : fmtTime(Number(h?.time_epoch));
    return [label, icon, color, temp];
  });
}