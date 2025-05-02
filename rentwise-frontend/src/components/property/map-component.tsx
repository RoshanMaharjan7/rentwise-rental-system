"use client";

import React, { useRef, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import L from "leaflet";
import { UseFormSetValue } from "react-hook-form";
import { PropertyFormData } from "./property-form";

// Custom marker icon
const customIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

interface MapComponentProps {
  selectedLocation: [number, number] | null;
  setSelectedLocation: React.Dispatch<React.SetStateAction<[number, number] | null>>;
  setValue: UseFormSetValue<PropertyFormData>;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  KATHMANDU_COORDS: [number, number];
}

const LocationMarker = ({ 
  setSelectedLocation, 
  setValue, 
  setSearchQuery 
}: { 
  setSelectedLocation: React.Dispatch<React.SetStateAction<[number, number] | null>>;
  setValue: UseFormSetValue<PropertyFormData>;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const map = useMap();
  
  useMapEvents({
    async click(e) {
      const { lat, lng } = e.latlng;
      setSelectedLocation([lat, lng]);
      
      // Reverse geocode to get place name
      try {
        const response = await fetch(
          `https://api.maptiler.com/geocoding/${lng},${lat}.json?key=NDag4CduMQAzO9ZY6KuJ`
        );
        const data = await response.json();

        const placeName = data.features?.[0]?.place_name || `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
    
        setValue("location", {
          title: placeName,
          lat: lat,
          lng: lng,
        });
        setSearchQuery(placeName);

        // Center map on clicked location with animation
        map.setView([lat, lng], 15, {
          animate: true,
          duration: 1
        });
      } catch (error) {
        console.error("Error getting place name:", error);
        setValue("location", {
          title: `${lat.toFixed(6)}, ${lng.toFixed(6)}`,
          lat: lat,
          lng: lng,
        });
      }
    },
  });

  return null;
};

export const MapComponent = ({
  selectedLocation,
  setSelectedLocation,
  setValue,
  setSearchQuery,
  KATHMANDU_COORDS,
}: MapComponentProps) => {
  const mapRef = useRef<L.Map>(null);

  useEffect(() => {
    if (!mapRef.current || typeof window === 'undefined') return;

    // Remove existing search control if any
    const existingControl = document.querySelector('.maplibregl-ctrl-geocoder');
    if (existingControl) {
      existingControl.remove();
    }

    // Load MapTiler scripts
    const loadMapTiler = () => {
      return new Promise<void>((resolve, reject) => {
        // Load MapTiler GL JS
        const script = document.createElement('script');
        script.src = 'https://cdn.maptiler.com/maplibregl-js/v2.4.0/maplibregl.js';
        script.async = true;
        script.onload = () => {
          const style = document.createElement('link');
          style.href = 'https://cdn.maptiler.com/maplibregl-js/v2.4.0/maplibregl.css';
          style.rel = 'stylesheet';
          document.head.appendChild(style);

          // Load MapTiler Geocoder
          const geocoderScript = document.createElement('script');
          geocoderScript.src = 'https://cdn.maptiler.com/maplibregl-geocoder/v2.0.0/maplibregl-geocoder.js';
          geocoderScript.async = true;
          geocoderScript.onload = () => {
            const geocoderStyle = document.createElement('link');
            geocoderStyle.href = 'https://cdn.maptiler.com/maplibregl-geocoder/v2.0.0/maplibregl-geocoder.css';
            geocoderStyle.rel = 'stylesheet';
            document.head.appendChild(geocoderStyle);

            // Initialize geocoder
            const geocoder = new (window as any).maplibregl.Geocoder({
              accessToken: 'NDag4CduMQAzO9ZY6KuJ',
              mapboxgl: (window as any).maplibregl,
              placeholder: 'Search for a place...',
              marker: false,
              map: mapRef.current
            });

            // Add geocoder to map
            mapRef.current?.addControl(geocoder);

            // Handle geocoder results
            geocoder.on('result', (e: any) => {
              const result = e.result;
              const [lng, lat] = result.center;
              setSelectedLocation([lat, lng]);
              setValue("location", {
                title: result.place_name,
                lat: lat,
                lng: lng,
              });
              setSearchQuery(result.place_name);

              // Center map on selected location with animation
              if (mapRef.current) {
                mapRef.current.setView([lat, lng], 15, {
                  animate: true,
                  duration: 1
                });
              }
            });

            // Handle geocoder clear
            geocoder.on('clear', () => {
              setSelectedLocation(null);
              setSearchQuery("");
              setValue("location", {
                title: "",
                lat: KATHMANDU_COORDS[0],
                lng: KATHMANDU_COORDS[1],
              });
            });

            resolve();
          };
          geocoderScript.onerror = reject;
          document.head.appendChild(geocoderScript);
        };
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    loadMapTiler().catch(error => {
      console.error('Error loading MapTiler:', error);
    });

    // Cleanup function
    return () => {
      const existingControl = document.querySelector('.maplibregl-ctrl-geocoder');
      if (existingControl) {
        existingControl.remove();
      }
    };
  }, [mapRef.current, setSelectedLocation, setValue, setSearchQuery, KATHMANDU_COORDS]);

  return (
    <MapContainer
      center={selectedLocation || KATHMANDU_COORDS}
      zoom={13}
      style={{ height: "100%", width: "100%" }}
      ref={mapRef}
    >
      <TileLayer
        url="https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=NDag4CduMQAzO9ZY6KuJ"
        attribution='<a href="https://www.maptiler.com/copyright/" target="_blank">&copy; MapTiler</a> <a href="https://www.openstreetmap.org/copyright" target="_blank">&copy; OpenStreetMap contributors</a>'
      />
      <LocationMarker
        setSelectedLocation={setSelectedLocation}
        setValue={setValue}
        setSearchQuery={setSearchQuery}
      />
      {selectedLocation && <Marker position={selectedLocation} icon={customIcon} />}
    </MapContainer>
  );
}; 