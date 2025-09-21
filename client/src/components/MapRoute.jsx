import React, { useEffect } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet-routing-machine";

function Routing({ origin, destination }) {
  const map = useMap();

  useEffect(() => {
    if (!origin || !destination) return;

    // Remove any existing routes before creating new one
    map.eachLayer((layer) => {
      if (layer.options && layer.options.name === "route") {
        map.removeLayer(layer);
      }
    });

    // Create a routing control
    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(origin.lat, origin.lng),
        L.latLng(destination.lat, destination.lng),
      ],
      lineOptions: { styles: [{ color: "#1E40AF", weight: 5 }] },
      createMarker: function () {
        return null; // Hide default markers
      },
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      show: false,
    }).addTo(map);

    return () => map.removeControl(routingControl);
  }, [origin, destination, map]);

  return null;
}

export default function MapRoute({ origin, destination }) {
  return (
    <MapContainer
      center={[20, 78]}
      zoom={5}
      style={{ height: "400px", width: "100%" }}
      className="rounded shadow"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {origin && destination && <Routing origin={origin} destination={destination} />}
    </MapContainer>
  );
}
