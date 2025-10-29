"use client";
import React from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { api } from "@/lib/axios";
import { useSocket } from "@/providers/socket-provider";

const busIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  shadowSize: [41, 41],
});

function Recenter({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  React.useEffect(() => {
    map.setView([lat, lng], map.getZoom() || 15);
  }, [lat, lng, map]);
  return null;
}

type LiveMapProps = {
  busId: string | number;
  scheduleId?: string | number;
};

export function LiveMap({ busId, scheduleId }: LiveMapProps) {
  const { socket, connected } = useSocket();
  const [pos, setPos] = React.useState<{ lat: number; lng: number; speed?: number } | null>(null);

  React.useEffect(() => {
    let room: string | null = null;
    async function bootstrap() {
      try {
        // Theo Postman chỉ có /tracking/health, không có /tracking/bus/:id
        await api.get(`/tracking/health`);
      } catch {}
      if (socket && scheduleId) {
        room = `schedule_${scheduleId}`;
        socket.emit("join", { room });
        socket.on("locationUpdate", (payload: any) => {
          if (payload?.bus_id == busId && payload?.lat && payload?.lng) {
            setPos({ lat: payload.lat, lng: payload.lng, speed: payload.speed });
          }
        });
      }
    }
    bootstrap();
    return () => {
      if (socket) {
        socket.off("locationUpdate");
        if (room) socket.emit("leave", { room });
      }
    };
  }, [socket, busId, scheduleId]);

  const center: L.LatLngExpression = pos ? [pos.lat, pos.lng] : [10.762622, 106.660172];

  return (
    <div className="w-full h-[60vh] rounded-md overflow-hidden border">
      <MapContainer center={center} zoom={15} style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap" />
        {pos && (
          <>
            <Marker position={[pos.lat, pos.lng]} icon={busIcon}>
              <Popup>
                <div className="space-y-1 text-sm">
                  <div>Tọa độ: {pos.lat.toFixed(5)}, {pos.lng.toFixed(5)}</div>
                  <div>Tốc độ: {pos.speed ?? 0} km/h</div>
                  <div>Socket: {connected ? "connected" : "disconnected"}</div>
                </div>
              </Popup>
            </Marker>
            <Recenter lat={pos.lat} lng={pos.lng} />
          </>
        )}
      </MapContainer>
    </div>
  );
}


