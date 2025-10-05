import { memo, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useSelector } from "react-redux";
import { selectWeather } from "../../features/weather/weatherContextSlice";
import { CITY_NAME } from "../../utils/constants";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const defaultIcon = L.icon({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});
function RecenterOnChange({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

const MapCard = memo(function MapCard({ zoom = 11 }) {
  const weather = useSelector(selectWeather);
  const lat = useMemo(() => Number(weather?.location?.lat), [weather]);
  const lon = useMemo(() => Number(weather?.location?.lon), [weather]);
  const hasCenter = Number.isFinite(lat) && Number.isFinite(lon);
  const center = hasCenter ? [lat, lon] : null;

  const label =
    weather?.location?.city ||
    sessionStorage.getItem(CITY_NAME) ||
    (hasCenter ? `${lat.toFixed(4)}, ${lon.toFixed(4)}` : "—");

  return (
    <article className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm dark:bg-slate-900/60 dark:border-white/10 dark:text-slate-100">
      <h2 className="p-6 text-2xl font-bold dark:text-white">Weather Map</h2>
      <div className="aspect-video w-full bg-cover bg-center">
        {!hasCenter ? (
          <div className="h-full w-full flex items-center justify-center text-gray-500 dark:text-slate-300">
            Loading map…
          </div>
        ) : (
          <MapContainer
            key={`${lat},${lon}`}
            center={center}
            zoom={zoom}
            scrollWheelZoom={true}
            style={{ height: "100%", width: "100%" }}
            className="h-full w-full"
          >
            <TileLayer
              attribution="© OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <RecenterOnChange center={center} zoom={zoom} />
            <Marker position={center} icon={defaultIcon}>
              <Popup>{label}</Popup>
            </Marker>
          </MapContainer>
        )}
      </div>
    </article>
  );
});

export default MapCard;
