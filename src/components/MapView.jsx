import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const markerIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [32, 32],
});

function MapView({ sensors }) {
  return (
    <MapContainer
      center={[9.72905, -74.68250]}
      zoom={15}
      scrollWheelZoom={true}
      className="w-full h-full"
      style={{ minHeight: "100%", height: "100%", width: "100%" }}
    >
      <TileLayer 
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" 
      />
      {sensors.map((s) => (
        <Marker key={s.id} position={[s.lat, s.lng]} icon={markerIcon}>
          <Popup>
            <strong>{s.name}</strong><br />
            Voltaje: {s.voltage}V<br />
            Corriente: {s.current}A<br />
            Temp: {s.temperature}°C
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default MapView;
