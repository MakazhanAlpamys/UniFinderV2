"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/lib/i18n";
import { Calendar, MapPin, ExternalLink, Globe, Trophy, Search, Filter } from "lucide-react";

interface Hackathon {
  id: number;
  name: string;
  website: string;
  start: string;
  end: string;
  city: string;
  state: string;
  country: string;
  countryCode: string;
  latitude: number;
  longitude: number;
  virtual: boolean;
  hybrid: boolean;
  mlhAssociated: boolean;
  logo: string;
  banner: string;
}

export default function HackathonsPage() {
  const { locale } = useLanguage();
  const [events, setEvents] = useState<Hackathon[]>([]);
  const [filtered, setFiltered] = useState<Hackathon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<"all" | "in-person" | "virtual" | "hybrid">("all");

  useEffect(() => {
    fetch("/api/hackathons")
      .then((res) => res.json())
      .then((data: Hackathon[]) => {
        setEvents(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch(() => {
        setError(t("common.error", locale));
        setLoading(false);
      });
  }, [locale]);

  useEffect(() => {
    let result = events;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          (e.city && e.city.toLowerCase().includes(q)) ||
          (e.state && e.state.toLowerCase().includes(q)) ||
          (e.country && e.country.toLowerCase().includes(q))
      );
    }

    if (filterType === "virtual") {
      result = result.filter((e) => e.virtual);
    } else if (filterType === "hybrid") {
      result = result.filter((e) => e.hybrid);
    } else if (filterType === "in-person") {
      result = result.filter((e) => !e.virtual && !e.hybrid);
    }

    setFiltered(result);
  }, [search, filterType, events]);

  function formatDate(dateStr: string) {
    const date = new Date(dateStr);
    return date.toLocaleDateString(locale === "ru" ? "ru-RU" : locale === "kk" ? "kk-KZ" : "en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function formatDateRange(start: string, end: string) {
    return `${formatDate(start)} — ${formatDate(end)}`;
  }

  function getLocationText(e: Hackathon) {
    if (e.virtual) return t("hack.virtual", locale);
    const parts = [e.city, e.state, e.country].filter(Boolean);
    return parts.join(", ") || t("hack.tba", locale);
  }

  function getBadge(e: Hackathon) {
    if (e.hybrid) return { label: t("hack.hybrid", locale), color: "bg-purple-100 text-purple-700" };
    if (e.virtual) return { label: t("hack.virtual", locale), color: "bg-blue-100 text-blue-700" };
    return { label: t("hack.inPerson", locale), color: "bg-green-100 text-green-700" };
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-primary/5 to-background">
      {/* Header */}
      <section className="py-8 sm:py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Trophy className="w-4 h-4" />
            Hack Club
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-3">
            {t("hack.title", locale)}
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            {t("hack.subtitle", locale)}
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="px-4 pb-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("hack.searchPlaceholder", locale)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>

            {/* Filter buttons */}
            <div className="flex gap-2 overflow-x-auto">
              <Filter className="w-4 h-4 text-muted-foreground self-center shrink-0" />
              {(["all", "in-person", "virtual", "hybrid"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                    filterType === type
                      ? "bg-primary text-white"
                      : "bg-white border border-border text-muted-foreground hover:border-primary/30"
                  }`}
                >
                  {type === "all"
                    ? t("hack.all", locale)
                    : type === "in-person"
                    ? t("hack.inPerson", locale)
                    : type === "virtual"
                    ? t("hack.virtual", locale)
                    : t("hack.hybrid", locale)}
                </button>
              ))}
            </div>
          </div>

          {/* Result count */}
          <p className="text-sm text-muted-foreground mt-3">
            {filtered.length} {t("hack.eventsFound", locale)}
          </p>
        </div>
      </section>

      {/* Events grid */}
      <section className="px-4 pb-12">
        <div className="max-w-6xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">{t("hack.noResults", locale)}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filtered.map((event) => {
                const badge = getBadge(event);
                return (
                  <div
                    key={event.id}
                    className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-lg hover:border-primary/20 transition-all group"
                  >
                    {/* Banner */}
                    {event.banner ? (
                      <div className="h-36 sm:h-40 overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5">
                        <img
                          src={event.banner}
                          alt={event.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      </div>
                    ) : (
                      <div className="h-36 sm:h-40 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                        <Trophy className="w-12 h-12 text-primary/30" />
                      </div>
                    )}

                    <div className="p-4 sm:p-5">
                      {/* Title + badges */}
                      <div className="flex items-start gap-2 mb-3">
                        {event.logo && (
                          <img
                            src={event.logo}
                            alt=""
                            className="w-8 h-8 rounded-lg object-cover shrink-0 mt-0.5"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = "none";
                            }}
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground text-base leading-tight line-clamp-2">
                            {event.name}
                          </h3>
                        </div>
                      </div>

                      {/* Badges */}
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${badge.color}`}>
                          {badge.label}
                        </span>
                        {event.mlhAssociated && (
                          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                            MLH
                          </span>
                        )}
                      </div>

                      {/* Date */}
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{formatDateRange(event.start, event.end)}</span>
                      </div>

                      {/* Location */}
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        {event.virtual ? (
                          <Globe className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span className="truncate">{getLocationText(event)}</span>
                      </div>

                      {/* CTA */}
                      {event.website && (
                        <a
                          href={event.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white bg-primary hover:bg-primary-light transition-colors w-full justify-center"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          {t("hack.learnMore", locale)}
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
