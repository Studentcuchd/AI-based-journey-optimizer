import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Card } from "@/components/ui/card";

// Fix for default marker icons in Leaflet
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

interface MapViewProps {
  center?: [number, number];
  markers?: Array<{ position: [number, number]; title: string; description?: string }>;
}

export const MapView = ({ center = [20, 0], markers = [] }: MapViewProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize map if not already created
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current, {
        center,
        zoom: markers.length > 0 ? 12 : 2,
        zoomControl: true,
        attributionControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);
    }

    // Clear existing markers
    mapInstanceRef.current.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        mapInstanceRef.current!.removeLayer(layer);
      }
    });

    // Add new markers
    if (markers.length > 0) {
      const bounds = L.latLngBounds(markers.map(m => m.position));
      
      markers.forEach((marker) => {
        const mapMarker = L.marker(marker.position).addTo(mapInstanceRef.current!);
        
        if (marker.title || marker.description) {
          mapMarker.bindPopup(`
            <div class="p-2">
              <h3 class="font-semibold text-lg">${marker.title}</h3>
              ${marker.description ? `<p class="text-sm text-gray-600 mt-1">${marker.description}</p>` : ''}
            </div>
          `);
        }
      });

      mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] });
    } else {
      mapInstanceRef.current.setView(center, 2);
    }

    // Cleanup
    return () => {
      // Don't destroy the map on every update, only on unmount
    };
  }, [center, markers]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <Card className="w-full max-w-4xl mx-auto overflow-hidden shadow-medium">
      <div ref={mapRef} className="w-full h-[500px]" />
    </Card>
  );
};
