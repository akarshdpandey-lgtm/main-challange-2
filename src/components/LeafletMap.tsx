import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

interface MapMarker {
  id: string;
  name: string;
  lat: number;
  lng: number;
  description: string;
  type?: string;
  time?: string; // Optional time for timeline ordering
}

interface LeafletMapProps {
  markers: MapMarker[];
  showRoute?: boolean; // Draw polyline connecting markers
  height?: string;
}

export const LeafletMap: React.FC<LeafletMapProps> = ({ 
  markers, 
  showRoute = false, 
  height = '450px' 
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Destroy existing instance if any
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Default center if no markers
    const centerLat = markers.length > 0 ? markers[0].lat : 0;
    const centerLng = markers.length > 0 ? markers[0].lng : 0;
    const zoomLevel = markers.length > 0 ? 13 : 2;

    // Initialize Leaflet Map
    const map = L.map(mapContainerRef.current, {
      zoomControl: false,
      scrollWheelZoom: true,
    }).setView([centerLat, centerLng], zoomLevel);

    mapInstanceRef.current = map;

    // Add zoom control at topright for cleaner aesthetic
    L.control.zoom({ position: 'topright' }).addTo(map);

    // Standard OpenStreetMap Tile Layer
    // Note: Dark mode is applied globally in index.css using a filter overlay on .leaflet-tile-container img
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Custom Gold SVG DivIcon
    const goldIcon = L.divIcon({
      html: `
        <div class="relative group">
          <svg class="w-8 h-8 drop-shadow-lg filter transition-transform duration-300 hover:scale-110" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="#D4AF37" stroke="#090B10" stroke-width="1.5"/>
          </svg>
        </div>
      `,
      className: '',
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32]
    });

    // Add Markers
    const markerInstances: L.Marker[] = [];
    const latlngs: L.LatLngExpression[] = [];

    markers.forEach((item) => {
      const pinLat = item.lat;
      const pinLng = item.lng;


      if (isNaN(pinLat) || isNaN(pinLng)) return;

      const marker = L.marker([pinLat, pinLng], { icon: goldIcon }).addTo(map);

      // Detail card inside popup
      const popupContent = `
        <div class="p-2 space-y-1.5 min-w-[200px]">
          <div class="flex items-center justify-between gap-2 border-b border-white/10 pb-1.5">
            <h4 class="text-xs font-semibold text-white tracking-wide font-sans m-0">${item.name}</h4>
            ${item.time ? `<span class="px-1.5 py-0.5 rounded bg-gold-accent/10 text-gold-accent text-[9px] font-bold font-sans">${item.time}</span>` : ''}
          </div>
          <p class="text-[10px] text-slate-300 leading-relaxed m-0">${item.description}</p>
          ${item.type ? `<p class="text-[9px] text-muted-slate italic m-0">${item.type}</p>` : ''}
          <div class="pt-1.5 flex justify-end">
            <a href="https://www.google.com/maps/search/?api=1&query=${pinLat},${pinLng}" target="_blank" rel="noopener noreferrer" class="text-[9px] text-gold-accent hover:underline flex items-center gap-1 font-sans">
              Google Maps &rarr;
            </a>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent);
      markerInstances.push(marker);
      latlngs.push([pinLat, pinLng]);
    });

    // Draw routing line if requested
    if (showRoute && latlngs.length > 1) {
      L.polyline(latlngs, {
        color: '#D4AF37',
        weight: 3.5,
        opacity: 0.8,
        dashArray: '6, 8',
        lineJoin: 'round'
      }).addTo(map);
    }

    // Set map bounds to contain all markers
    if (markers.length > 0) {
      const group = L.featureGroup(markerInstances);
      // Wait for rendering to fit bounds properly
      setTimeout(() => {
        if (mapInstanceRef.current) {
          map.fitBounds(group.getBounds().pad(0.15));
        }
      }, 100);
    }

    // Handle window resize
    const handleResize = () => {
      map.invalidateSize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [markers, showRoute]);

  return (
    <div className="relative w-full rounded-xl overflow-hidden border border-white/8 bg-bg-dark shadow-2xl">
      {/* Map Container */}
      <div 
        ref={mapContainerRef} 
        style={{ height }} 
        className="w-full z-10"
      />
      
      {/* Map Overlay Indicator */}
      <div className="absolute bottom-4 left-4 z-20 px-3 py-1.5 rounded-lg bg-bg-dark/80 backdrop-blur-sm border border-white/8 pointer-events-none">
        <span className="text-[10px] text-gold-accent tracking-widest font-semibold uppercase flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gold-accent animate-ping"></span>
          Tactical Map
        </span>
      </div>
    </div>
  );
};
