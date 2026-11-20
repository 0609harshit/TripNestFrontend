import React, { useEffect, useRef } from "react";
import { MapPin, Navigation } from "lucide-react";

const MapView = ({ coordinates = [77.209, 28.6139], location, country }) => {
  const mapContainerRef = useRef(null);
  const mapboxToken = import.meta.env.VITE_MAPBOX_TOKEN;

  const [lng, lat] = coordinates && coordinates.length === 2 ? coordinates : [77.209, 28.6139];

  useEffect(() => {
    // Check if Mapbox GL JS is loaded globally or if token exists
    if (!mapboxToken || !mapContainerRef.current) return;

    // Load mapbox script dynamically if token is supplied
    const loadMap = async () => {
      try {
        if (!window.mapboxgl) {
          const link = document.createElement("link");
          link.href = "https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.css";
          link.rel = "stylesheet";
          document.head.appendChild(link);

          const script = document.createElement("script");
          script.src = "https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.js";
          script.onload = () => initMap();
          document.body.appendChild(script);
        } else {
          initMap();
        }
      } catch (err) {
        console.warn("Mapbox failed to load:", err);
      }
    };

    const initMap = () => {
      if (!window.mapboxgl || !mapContainerRef.current) return;
      window.mapboxgl.accessToken = mapboxToken;
      const map = new window.mapboxgl.Map({
        container: mapContainerRef.current,
        style: "mapbox://styles/mapbox/streets-v12",
        center: [lng, lat],
        zoom: 12
      });

      new window.mapboxgl.Marker({ color: "#FF385C" })
        .setLngLat([lng, lat])
        .addTo(map);

      map.addControl(new window.mapboxgl.NavigationControl(), "top-right");
    };

    loadMap();
  }, [lng, lat, mapboxToken]);

  return (
    <div style={{ marginTop: "32px", borderTop: "1px solid var(--border-color)", paddingTop: "32px" }}>
      <h3 style={{ fontSize: "1.35rem", fontWeight: 700, marginBottom: "8px" }}>
        Where you'll be
      </h3>
      <p style={{ color: "var(--text-muted)", marginBottom: "20px", display: "flex", alignItems: "center", gap: "6px" }}>
        <MapPin size={18} color="var(--primary)" />
        {location}, {country}
      </p>

      {mapboxToken ? (
        <div
          ref={mapContainerRef}
          style={{
            width: "100%",
            height: "400px",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
            boxShadow: "var(--shadow-sm)"
          }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "300px",
            background: "linear-gradient(135deg, #e3f2fd, #f5f5f5)",
            borderRadius: "var(--radius-lg)",
            border: "1px solid var(--border-color)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            color: "var(--text-main)",
            padding: "20px",
            textAlign: "center"
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              background: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "var(--shadow-md)",
              color: "var(--primary)"
            }}
          >
            <Navigation size={28} />
          </div>
          <div>
            <h4 style={{ fontWeight: 600, fontSize: "1.1rem" }}>{location}, {country}</h4>
            <p style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>
              Coordinates: {lat.toFixed(4)}° N, {lng.toFixed(4)}° E
            </p>
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${location}, ${country}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              marginTop: "8px",
              padding: "8px 18px",
              background: "#ffffff",
              border: "1px solid var(--border-dark)",
              borderRadius: "var(--radius-full)",
              fontSize: "0.85rem",
              fontWeight: 600,
              display: "inline-flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            Open in Google Maps
          </a>
        </div>
      )}
    </div>
  );
};

export default MapView;
