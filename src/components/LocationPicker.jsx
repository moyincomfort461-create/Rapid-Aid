import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const defaultPosition = [6.5244, 3.3792];

const markerIcon = new L.Icon({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function MapClick({ position, setPosition }) {
  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });

  return <Marker position={position} icon={markerIcon} />;
}

export default function LocationPicker({ onLocationSelect }) {
  const [position, setPosition] = useState(defaultPosition);
  const [message, setMessage] = useState("");

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setMessage("Your browser does not support location access.");
      return;
    }

    setMessage("Getting your location...");

    navigator.geolocation.getCurrentPosition(
      (location) => {
        const newPosition = [
          location.coords.latitude,
          location.coords.longitude,
        ];

        setPosition(newPosition);
        onLocationSelect(newPosition);
        setMessage("Your current location has been selected!");
      },
      () => {
        setMessage("Location access denied or unavailable. Please select a location on the map.");
      },
      { enableHighAccuracy: true, timeout: 15000 }
    );
  };

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={getCurrentLocation}
        className="bg-blue-600 text-white px-5 py-3 rounded-xl font-bold hover:bg-blue-700"
      >
        Use My Current Location
      </button>

      {message && <p className="text-sm text-slate-600">{message}</p>}

      <MapContainer
        center={position}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: "350px", width: "100%", borderRadius: "15px" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClick position={position} setPosition={(newPosition) => {
          setPosition(newPosition);
          onLocationSelect(newPosition);
        }} />
      </MapContainer>

      <p className="text-sm text-slate-600">
        Latitude: {position[0].toFixed(6)} |
        Longitude: {position[1].toFixed(6)}
      </p>
    </div>
  );
}