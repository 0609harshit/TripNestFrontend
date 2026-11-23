import React, { useEffect, useRef } from "react";
import { MapPin, Navigation } from "lucide-react";
import "./MapView.css";

const MapView = ({ coordinates = [77.209, 28.6139], location, country }) => {
  const mapContainerRef = useRef(null);
  const mapboxToken = import.meta.env.VITE_MAPBOX_TOKEN;

  const [lng, lat] = coordinates && coordinates.length === 2 ? coordinates : [77.209, 28.6139];

  useEffect(() => {
    if (!mapboxToken || !mapContainerRef.current) return;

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
    <div className="map-view-section">
      <h3 className="map-view-title">
        Where you'll be
      </h3>
      <p className="map-view-location">
        <MapPin size={18} color="var(--primary)" />
        {location}, {country}
      </p>

      {mapboxToken ? (
        <div ref={mapContainerRef} className="map-view-container" />
      ) : (
        <div className="map-view-fallback">
          <div className="map-view-fallback-icon">
            <Navigation size={28} />
          </div>
          <div>
            <h4 className="map-view-fallback-city">{location}, {country}</h4>
            <p className="map-view-fallback-coords">
              Coordinates: {lat.toFixed(4)}° N, {lng.toFixed(4)}° E
            </p>
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${location}, ${country}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="map-view-fallback-link"
          >
            Open in Google Maps
          </a>
        </div>
      )}
    </div>
  );
};

export default MapView;
