import { useEffect, useLayoutEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import { delhiGreenCorridors, GreenCorridorLocation } from "../delhiGreenCorridors";

/* 🔧 Fix Leaflet marker icons for Vite */
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

export interface ProposedCorridor {
  id: string;
  startPoint: { lat: number; lng: number; name: string };
  endPoint: { lat: number; lng: number; name: string };
  interventions: string[];
  votes: number;
  comments: string[];
  createdAt: Date;
}

export default function CityMap({
  layers,
  viewMode = "routing",
  onCorridorCreated,
  proposedCorridors = [],
}: {
  layers: { greenCorridors: boolean };
  viewMode?: "routing" | "corridors";
  onCorridorCreated?: (corridor: ProposedCorridor) => void;
  proposedCorridors?: ProposedCorridor[];
}) {
  const mapRef = useRef<L.Map | null>(null);
  const baseTileRef = useRef<L.TileLayer | null>(null);

  const routingLinesRef = useRef<L.Polyline[]>([]);
  const corridorMarkersRef = useRef<L.Marker[]>([]);
  const savedCorridorsRef = useRef<L.Polyline[]>([]);

  const clickCountRef = useRef(0);
  const clickPointsRef = useRef<L.LatLng[]>([]);
  const clickNamesRef = useRef<string[]>([]);

  const [baseLayer, setBaseLayer] = useState<"street" | "satellite" | "topo">(
    "street"
  );
  const [loading, setLoading] = useState(false);

  /* ================= MAP INITIALIZATION (CRITICAL FIX) ================= */
  useLayoutEffect(() => {
    if (mapRef.current) return;

    const container = document.getElementById("leaflet-map");
    if (!container) return;

    const map = L.map(container, {
      center: [28.6139, 77.209],
      zoom: 13,
      zoomControl: true,
    });

    mapRef.current = map;

    baseTileRef.current = L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      { attribution: "© OpenStreetMap" }
    ).addTo(map);

    const handleClick = async (e: L.LeafletMouseEvent) => {
      const count = clickCountRef.current;

      if (count === 0) {
        clickPointsRef.current[0] = e.latlng;
        clickNamesRef.current[0] = "Location A";
        clickCountRef.current = 1;
      } else {
        clickPointsRef.current[1] = e.latlng;
        clickNamesRef.current[1] = "Location B";

        await calculateGreenRoute(
          clickPointsRef.current[0],
          clickPointsRef.current[1],
          clickNamesRef.current[0],
          clickNamesRef.current[1]
        );

        clickCountRef.current = 0;
        clickPointsRef.current = [];
        clickNamesRef.current = [];
      }
    };

    map.on("click", handleClick);

    return () => {
      map.off("click", handleClick);
      map.remove();
      mapRef.current = null;
      baseTileRef.current = null;
    };
  }, []);

  /* ================= ROUTING (OSRM ONLY) ================= */
  const calculateGreenRoute = async (
    start: L.LatLng,
    end: L.LatLng,
    startName: string,
    endName: string
  ) => {
    if (!mapRef.current) return;
    const map = mapRef.current;

    routingLinesRef.current.forEach(l => map.removeLayer(l));
    routingLinesRef.current = [];

    setLoading(true);

    try {
      const res = await fetch(
        `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${end.lng},${end.lat}?overview=full&geometries=geojson`
      );

      const data = await res.json();
      const coords = data.routes?.[0]?.geometry?.coordinates ?? [];

      const latlngs = coords.map((c: number[]) => [c[1], c[0]]);

      const line = L.polyline(latlngs, {
        color: "#00FF9D",
        weight: 6,
        opacity: 1,
        dashArray: "10,10",
      }).addTo(map);

      routingLinesRef.current.push(line);

      const corridor: ProposedCorridor = {
        id: `corridor-${Date.now()}`,
        startPoint: { lat: start.lat, lng: start.lng, name: startName },
        endPoint: { lat: end.lat, lng: end.lng, name: endName },
        interventions: [
          "Tree plantation along route",
          "Shaded pedestrian pathway",
          "Green roadside buffer",
        ],
        votes: 0,
        comments: [],
        createdAt: new Date(),
      };

      onCorridorCreated?.(corridor);
    } catch (err) {
      console.error("Routing failed:", err);
    } finally {
      setLoading(false);
    }
  };

  /* ================= BASE LAYER SWITCH ================= */
  useEffect(() => {
    if (!mapRef.current || !baseTileRef.current) return;
    const map = mapRef.current;

    map.removeLayer(baseTileRef.current);

    let url = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
    let attribution = "© OpenStreetMap";

    if (baseLayer === "satellite") {
      url =
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
      attribution = "© Esri";
    } else if (baseLayer === "topo") {
      url = "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png";
      attribution = "© OpenTopoMap";
    }

    baseTileRef.current = L.tileLayer(url, { attribution }).addTo(map);
  }, [baseLayer]);

  /* ================= CORRIDORS VIEW ================= */
  useEffect(() => {
    if (!mapRef.current || viewMode !== "corridors") return;
    const map = mapRef.current;

    corridorMarkersRef.current.forEach(m => map.removeLayer(m));
    corridorMarkersRef.current = [];

    delhiGreenCorridors.forEach((loc: GreenCorridorLocation) => {
      const marker = L.marker([loc.lat, loc.lng]).addTo(map);
      marker.bindPopup(
        `<strong>${loc.name}</strong><br/>${loc.description}`
      );
      corridorMarkersRef.current.push(marker);
    });

    map.fitBounds(
      L.latLngBounds(delhiGreenCorridors.map(l => [l.lat, l.lng])),
      { padding: [40, 40] }
    );
  }, [viewMode]);

  /* ================= SAVED CORRIDORS ================= */
  useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current;

    savedCorridorsRef.current.forEach(l => map.removeLayer(l));
    savedCorridorsRef.current = [];

    proposedCorridors.forEach(c => {
      const line = L.polyline(
        [
          [c.startPoint.lat, c.startPoint.lng],
          [c.endPoint.lat, c.endPoint.lng],
        ],
        {
          color: c.votes > 5 ? "#00FF9D" : "#FFD700",
          weight: c.votes > 5 ? 4 : 3,
          dashArray: "5,5",
        }
      ).addTo(map);

      savedCorridorsRef.current.push(line);
    });
  }, [proposedCorridors]);

  /* ================= UI ================= */
  return (
    <div className="h-[60vh] w-full rounded-xl overflow-hidden relative">
      <div id="leaflet-map" className="w-full h-full" />

      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/70 text-white z-[1000]">
          Loading route…
        </div>
      )}

      <div className="absolute top-4 right-4 z-[1000] flex gap-2">
        {(["street", "satellite", "topo"] as const).map(l => (
          <button
            key={l}
            onClick={() => setBaseLayer(l)}
            className={`px-3 py-1 text-xs rounded font-bold ${
              baseLayer === l
                ? "bg-teal-400 text-black"
                : "bg-black/60 text-white"
            }`}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}
