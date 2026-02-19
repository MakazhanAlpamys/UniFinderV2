"use client";

import { useEffect, useState, useMemo } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/lib/i18n";
import api, { University } from "@/lib/api";
import { MapPin, Search, SlidersHorizontal } from "lucide-react";
import dynamic from "next/dynamic";

const MapContainer = dynamic(
  () => import("react-leaflet").then((m) => m.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((m) => m.TileLayer),
  { ssr: false }
);
const MarkerDyn = dynamic(
  () => import("react-leaflet").then((m) => m.Marker),
  { ssr: false }
);
const PopupDyn = dynamic(
  () => import("react-leaflet").then((m) => m.Popup),
  { ssr: false }
);

const TYPES = ["Public", "Private", "For-Profit"];

export default function MapPage() {
  const { locale } = useLanguage();
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [maxTuition, setMaxTuition] = useState(80000);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    api.get<University[]>("/universities/all")
      .then((res) => setUniversities(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (mounted) {
      import("leaflet").then((L) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        delete (L.Icon.Default.prototype as any)._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
          iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
          shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
        });
      });
    }
  }, [mounted]);

  const filtered = useMemo(() => {
    return universities.filter((u) => {
      if (!u.latitude || !u.longitude) return false;
      if (search) {
        const s = search.toLowerCase();
        if (!u.name?.toLowerCase().includes(s) && !u.city?.toLowerCase().includes(s) && !u.state?.toLowerCase().includes(s)) return false;
      }
      if (typeFilter && u.type !== typeFilter) return false;
      if (u.tuitionOutState && u.tuitionOutState > maxTuition) return false;
      return true;
    });
  }, [universities, search, typeFilter, maxTuition]);

  const displayMarkers = filtered.slice(0, 500);

  const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

  if (!mounted) return null;

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      {/* Top bar */}
      <div className="bg-card border-b border-border px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-3 items-center">
          <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            {t("map.title", locale)}
          </h1>
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder={t("hero.search.placeholder", locale)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
            />
          </div>
          <button onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-all ${showFilters ? "bg-primary text-white border-primary" : "bg-card border-border hover:border-primary/30 text-foreground"}`}>
            <SlidersHorizontal className="w-4 h-4" />
            {t("search.filters", locale)}
          </button>
          <span className="text-sm text-muted-foreground">{filtered.length} {t("map.showing", locale)}</span>
        </div>
        {showFilters && (
          <div className="max-w-7xl mx-auto mt-3 flex flex-wrap gap-4 items-end">
            <div>
              <label className="block text-xs text-muted-foreground mb-1">{t("filter.type", locale)}</label>
              <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3 py-2 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="">{t("filter.all", locale)}</option>
                {TYPES.map((tp) => <option key={tp} value={tp}>{t(`filter.type.${tp}`, locale)}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1">{t("map.maxTuition", locale)}: {fmt(maxTuition)}</label>
              <input type="range" min={5000} max={80000} step={1000} value={maxTuition}
                onChange={(e) => setMaxTuition(Number(e.target.value))}
                className="w-48 accent-primary" />
            </div>
          </div>
        )}
      </div>

      {/* Map */}
      <div className="flex-1 relative">
        {loading && (
          <div className="absolute inset-0 z-[1000] flex items-center justify-center bg-card/80">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          </div>
        )}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css" />
        <MapContainer
          center={[39.5, -98.35]}
          zoom={4}
          style={{ height: "100%", width: "100%" }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {displayMarkers.map((uni) => (
            <MarkerDyn key={uni.slug} position={[uni.latitude, uni.longitude]}>
              <PopupDyn>
                <div className="text-sm min-w-[200px]">
                  <a href={`/universities/${uni.slug}`} className="font-bold text-primary hover:underline text-base">{uni.name}</a>
                  <p className="text-gray-600 mt-1">{uni.city}, {uni.state}</p>
                  {uni.type && <p className="text-xs text-gray-500 mt-0.5">{t(`filter.type.${uni.type}`, locale)}</p>}
                  <div className="flex gap-3 mt-2 text-xs">
                    {uni.tuitionOutState > 0 && <span>{t("card.tuition", locale)}: <b>{fmt(uni.tuitionOutState)}</b></span>}
                    {uni.acceptanceRate > 0 && <span>{t("card.acceptance", locale)}: <b>{(uni.acceptanceRate * 100).toFixed(0)}%</b></span>}
                  </div>
                  {uni.ranking > 0 && <p className="text-xs mt-1 text-orange-500 font-medium">#{uni.ranking} {t("card.ranking", locale)}</p>}
                </div>
              </PopupDyn>
            </MarkerDyn>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
