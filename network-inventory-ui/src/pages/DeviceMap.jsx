// src/components/DeviceMap.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { listofDevices } from "../service/api";

// Fix default icon paths
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";
L.Icon.Default.mergeOptions({ iconUrl, iconRetinaUrl, shadowUrl });

const WORLD_CENTER = [20, 0];
const WORLD_ZOOM = 2;
const COUNTRY_ZOOM = 4;

// Colored marker icons
const greenIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const orangeIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png",
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// helper to get country from lat/lng
async function getCountryFromCoords(lat, lon) {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=3&addressdetails=1`
    );
    const data = await res.json();
    return data.address?.country || "Unknown";
  } catch {
    return "Unknown";
  }
}

export default function DeviceMap() {
  const [devices, setDevices] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("All");
  const [error, setError] = useState("");

  const mapRef = useRef(null);
  const mapDivRef = useRef(null);
  const markersLayerRef = useRef(null);

  // ✅ Fetch devices + parse location
  useEffect(() => {
    (async () => {
      try {
        const data = await listofDevices();
        const valid = Array.isArray(data) ? data : [];

        const withCountries = await Promise.all(
          valid.map(async (d) => {
            let lat = null,
              lon = null;

            if (d.location) {
              const regex1 = /latitude:\s*([\d.-]+).*longitude:\s*([\d.-]+)/i;
              const regex2 = /^\s*([\d.-]+)\s*,\s*([\d.-]+)\s*$/;

              let match = d.location.match(regex1);
              if (match) {
                lat = parseFloat(match[1]);
                lon = parseFloat(match[2]);
              } else {
                match = d.location.match(regex2);
                if (match) {
                  lat = parseFloat(match[1]);
                  lon = parseFloat(match[2]);
                }
              }
            }

            if (!isNaN(lat) && !isNaN(lon) && !(lat === 0 && lon === 0)) {
              const country = await getCountryFromCoords(lat, lon);
              return { ...d, latitude: lat, longitude: lon, country };
            }

            return { ...d, latitude: null, longitude: null, country: "Unknown" };
          })
        );

        setDevices(withCountries);
      } catch (e) {
        setError(`Failed to load devices: ${e.message}`);
      }
    })();
  }, []);

  // Extract unique countries
  const countries = useMemo(() => {
    const set = new Set(devices.map((d) => d.country));
    set.delete("Unknown");
    return ["All", ...Array.from(set).sort()];
  }, [devices]);

  // Filter devices + map center
  const { filtered, center, zoom } = useMemo(() => {
    const filtered =
      selectedCountry === "All"
        ? devices
        : devices.filter((d) => d.country === selectedCountry);

    let center = WORLD_CENTER;
    if (selectedCountry !== "All" && filtered.length > 0) {
      const sample = filtered[0];
      center = [sample.latitude, sample.longitude];
    }

    const zoom = selectedCountry === "All" ? WORLD_ZOOM : COUNTRY_ZOOM;
    return { filtered, center, zoom };
  }, [devices, selectedCountry]);

  // Init map once
  useEffect(() => {
    if (mapRef.current || !mapDivRef.current) return;

    const map = L.map(mapDivRef.current, {
      center: WORLD_CENTER,
      zoom: WORLD_ZOOM,
      worldCopyJump: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
      maxZoom: 19,
    }).addTo(map);

    const layer = L.layerGroup().addTo(map);

    mapRef.current = map;
    markersLayerRef.current = layer;
  }, []);

  // Update map view when dropdown changes
  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.setView(center, zoom, { animate: true });
  }, [center, zoom]);

  // Render markers for filtered devices
  useEffect(() => {
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    filtered.forEach((d) => {
      if (!d.latitude || !d.longitude) return;

      let icon;
      switch ((d.status || "").toLowerCase()) {
        case "online":
          icon = greenIcon;
          break;
        case "offline":
          icon = redIcon;
          break;
        case "under maintenance":
          icon = orangeIcon;
          break;
        default:
          icon = L.Icon.Default.prototype;
      }

      L.marker([d.latitude, d.longitude], { icon })
        .addTo(layer)
        .bindPopup(`
          <div style="font-size: 13px; line-height:1.3">
            <strong>${d.deviceName || d.device_name || "Device"}</strong><br/>
            IP: ${d.ipAddress || d.ip_address || "-"}<br/>
            Country: ${d.country || "Unknown"}<br/>
            Status: ${d.status || "-"}
          </div>
        `);
    });
  }, [filtered]);

  return (
    <div style={{ marginLeft: "10px", padding: "12px", boxSizing: "border-box" }}>
      <h2 style={{ margin: "10px 0 16px" }}>Device Map (Country-wise)</h2>

      <div
        style={{
          display: "flex",
          gap: 12,
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <label style={{ fontWeight: 600 }}>
          Country:&nbsp;
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            style={{
              padding: "8px 10px",
              borderRadius: 6,
              border: "1px solid #ccc",
              minWidth: 180,
            }}
          >
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <span style={{ color: "#666" }}>
          Showing <strong>{filtered.length}</strong> device(s)
          {selectedCountry !== "All" ? ` in ${selectedCountry}` : ""}.
        </span>
      </div>

      {error && (
        <div
          style={{
            color: "#b00020",
            background: "#fdecec",
            padding: 10,
            borderRadius: 8,
            marginBottom: 10,
          }}
        >
          {error}
        </div>
      )}

      <div
        ref={mapDivRef}
        style={{
          height: "70vh",
          width: "100%",
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        }}
      />
    </div>
  );
}
