import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export const DisasterMap = ({
  disasters = [],
  shelters = [],
  requests = [],
  resources = [],
  volunteers = [],
  center = [11.605, 76.083],
  zoom = 9,
  onLocationSelect,
  interactiveSelect = false
}) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layerGroupRef = useRef(null);

  const [activeTileLayer, setActiveTileLayer] = useState("carto");
  const [activeLayersFilter, setActiveLayersFilter] = useState({
    disasters: true,
    shelters: true,
    requests: true,
    volunteers: true,
    resources: true
  });

  const tileLayers = {
    carto: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    osm: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    topo: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
  };

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center,
        zoom,
        zoomControl: false
      });

      L.control.zoom({ position: "bottomright" }).addTo(map);

      L.tileLayer(tileLayers[activeTileLayer], {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(map);

      layerGroupRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;

      map.on("click", (e) => {
        const { lat, lng } = e.latlng;
        if (interactiveSelect && onLocationSelect) {
          onLocationSelect(lat, lng, `Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`);
        }
      });
    }
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current) return;
    mapInstanceRef.current.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        mapInstanceRef.current?.removeLayer(layer);
      }
    });

    L.tileLayer(tileLayers[activeTileLayer], {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap'
    }).addTo(mapInstanceRef.current);
  }, [activeTileLayer]);

  useEffect(() => {
    if (!mapInstanceRef.current || !layerGroupRef.current) return;

    const group = layerGroupRef.current;
    group.clearLayers();

    // 1. DISASTERS LAYER
    if (activeLayersFilter.disasters && Array.isArray(disasters)) {
      disasters.forEach((d) => {
        const lat = Number(d.latitude ?? d.lat ?? 11.605 + (Math.random() * 0.5 - 0.25));
        const lng = Number(d.longitude ?? d.lng ?? 76.083 + (Math.random() * 0.5 - 0.25));

        if (isNaN(lat) || isNaN(lng)) return;

        const severityStr = String(d.severity || "HIGH").toUpperCase();
        const color = severityStr === "CRITICAL" ? "#FF5A5F" : severityStr === "HIGH" ? "#FFB703" : "#00B4D8";
        
        const icon = L.divIcon({
          className: "custom-disaster-marker",
          html: `<div style="
            background-color: ${color};
            width: 32px;
            height: 32px;
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: 800;
            font-size: 14px;
          ">
            !
          </div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        });

        try {
          const marker = L.marker([lat, lng], { icon }).addTo(group);

          L.circle([lat, lng], {
            color,
            fillColor: color,
            fillOpacity: 0.15,
            radius: (d.radiusKm || 8) * 1000
          }).addTo(group);

          marker.bindPopup(`
            <div style="font-family: 'Inter', sans-serif; padding: 4px; max-width: 220px;">
              <div style="display: inline-block; padding: 2px 8px; background: ${color}; color: white; border-radius: 4px; font-size: 10px; font-weight: 800; text-transform: uppercase;">
                ${severityStr} INCIDENT
              </div>
              <h4 style="margin: 6px 0 2px 0; font-weight: 800; font-size: 14px; color: #172033;">${d.title || "Disaster Emergency"}</h4>
              <p style="margin: 0; font-size: 11px; color: #64748B;">${d.location || "Location Details"}</p>
              <div style="margin-top: 8px; font-size: 11px; font-weight: 600; color: #172033;">
                Status: <strong>${d.status || "REPORTED"}</strong><br/>
                Reported By: <strong>${d.reportedBy || "NEOC Admin"}</strong>
              </div>
            </div>
          `);
        } catch (err) {
          console.warn("Disaster marker draw error:", err);
        }
      });
    }

    // 2. SHELTERS LAYER
    if (activeLayersFilter.shelters && Array.isArray(shelters)) {
      shelters.forEach((s, idx) => {
        const lat = Number(s.latitude ?? s.lat ?? (11.55 + (idx * 0.04)));
        const lng = Number(s.longitude ?? s.lng ?? (76.12 + (idx * 0.04)));

        if (isNaN(lat) || isNaN(lng)) return;

        const sName = s.shelterName || s.name || "Relief Shelter";
        const sCap = s.capacity || 500;
        const sOcc = s.occupied ?? s.currentOccupancy ?? 0;

        const icon = L.divIcon({
          className: "custom-shelter-marker",
          html: `<div style="
            background-color: #34D399;
            width: 28px;
            height: 28px;
            border-radius: 8px;
            border: 2px solid white;
            box-shadow: 0 4px 8px rgba(0,0,0,0.25);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #0E1726;
            font-weight: 800;
            font-size: 12px;
          ">
            S
          </div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });

        try {
          const marker = L.marker([lat, lng], { icon }).addTo(group);

          marker.bindPopup(`
            <div style="font-family: 'Inter', sans-serif; padding: 4px; max-width: 220px;">
              <span style="font-size: 10px; font-weight: 800; color: #047857; text-transform: uppercase;">Relief Camp</span>
              <h4 style="margin: 4px 0 2px 0; font-weight: 800; font-size: 13px; color: #172033;">${sName}</h4>
              <p style="margin: 0; font-size: 11px; color: #64748B;">Occupancy: <strong>${sOcc} / ${sCap}</strong></p>
              <p style="margin: 4px 0 0 0; font-size: 10px; color: #64748B;">Contact: ${s.contactPerson || "Officer Incharge"} (${s.contactPhone || "+91 94477 12345"})</p>
            </div>
          `);
        } catch (err) {
          console.warn("Shelter marker draw error:", err);
        }
      });
    }

    // 3. EMERGENCY SOS REQUESTS LAYER
    if (activeLayersFilter.requests && Array.isArray(requests)) {
      requests.forEach((r, idx) => {
        const lat = Number(r.lat ?? r.latitude ?? (11.60 + (idx * 0.03)));
        const lng = Number(r.lng ?? r.longitude ?? (76.08 + (idx * 0.03)));

        if (isNaN(lat) || isNaN(lng)) return;

        const reqSeverity = String(r.severity || "HIGH").toUpperCase();
        const reqColor = reqSeverity === "CRITICAL" ? "#FF5A5F" : "#FFB703";

        const icon = L.divIcon({
          className: "custom-request-marker",
          html: `<div style="
            background-color: ${reqColor};
            width: 24px;
            height: 24px;
            border-radius: 50%;
            border: 2px solid white;
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: 800;
            font-size: 11px;
          ">
            SOS
          </div>`,
          iconSize: [24, 24],
          iconAnchor: [12, 12]
        });

        try {
          const marker = L.marker([lat, lng], { icon }).addTo(group);

          marker.bindPopup(`
            <div style="font-family: 'Inter', sans-serif; padding: 4px; max-width: 220px;">
              <span style="font-size: 10px; font-weight: 800; color: #FF5A5F;">SOS ${r.category || "EMERGENCY"}</span>
              <h4 style="margin: 2px 0; font-weight: 800; font-size: 12px; color: #172033;">${r.title || "Disress Call"}</h4>
              <p style="margin: 0; font-size: 11px; color: #64748B;">${r.address || "Emergency Location"}</p>
              <div style="margin-top: 4px; font-size: 10px; font-weight: 700; color: #172033;">
                Status: <span style="color: ${r.status === 'PENDING' ? '#FF5A5F' : '#34D399'};">${r.status || "PENDING"}</span>
              </div>
            </div>
          `);
        } catch (err) {
          console.warn("Request marker draw error:", err);
        }
      });
    }

  }, [disasters, shelters, requests, activeLayersFilter]);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg border border-slate-200">
      
      {/* Tile Selector Overlay */}
      <div className="absolute top-4 right-4 z-20 bg-[#0E1726]/90 backdrop-blur-md p-1.5 rounded-xl border border-white/10 flex items-center gap-1 shadow-md text-xs font-heading font-bold text-white">
        <button
          type="button"
          onClick={() => setActiveTileLayer("carto")}
          className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${activeTileLayer === "carto" ? "bg-[#00B4D8] text-[#0E1726]" : "hover:bg-white/10 text-slate-300"}`}
        >
          Voyager
        </button>
        <button
          type="button"
          onClick={() => setActiveTileLayer("osm")}
          className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${activeTileLayer === "osm" ? "bg-[#00B4D8] text-[#0E1726]" : "hover:bg-white/10 text-slate-300"}`}
        >
          Street
        </button>
        <button
          type="button"
          onClick={() => setActiveTileLayer("topo")}
          className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${activeTileLayer === "topo" ? "bg-[#00B4D8] text-[#0E1726]" : "hover:bg-white/10 text-slate-300"}`}
        >
          Terrain
        </button>
      </div>

      <div ref={mapContainerRef} className="w-full h-full min-h-[500px]" />
    </div>
  );
};
