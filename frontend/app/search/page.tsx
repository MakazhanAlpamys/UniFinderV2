"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { t } from "@/lib/i18n";
import api, { University, PageResponse } from "@/lib/api";
import { UniversityCard } from "@/components/UniversityCard";
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from "lucide-react";

const UNIVERSITY_TYPES = ["Public", "Private", "For-Profit"];

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY","DC","PR","GU","VI","AS","MP"
];

function SearchPageContent() {
  const { locale } = useLanguage();
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [universities, setUniversities] = useState<University[]>([]);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());

  // Filters state
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [state, setState] = useState("");
  const [type, setType] = useState("");
  const [minTuition, setMinTuition] = useState("");
  const [maxTuition, setMaxTuition] = useState("");
  const [minAcceptance, setMinAcceptance] = useState("");
  const [maxAcceptance, setMaxAcceptance] = useState("");
  const [minSat, setMinSat] = useState("");
  const [maxSat, setMaxSat] = useState("");
  const [sortBy, setSortBy] = useState("ranking");
  const [sortDir, setSortDir] = useState("asc");

  const fetchData = useCallback(async (page: number = 0) => {
    setLoading(true);
    try {
      const params: Record<string, string> = { page: String(page), size: "12", sortBy, sortDir };
      if (search) params.search = search;
      if (state) params.state = state;
      if (type) params.type = type;
      if (minTuition) params.minTuition = minTuition;
      if (maxTuition) params.maxTuition = maxTuition;
      if (minAcceptance) params.minAcceptanceRate = String(Number(minAcceptance) / 100);
      if (maxAcceptance) params.maxAcceptanceRate = String(Number(maxAcceptance) / 100);
      if (minSat) params.minSat = minSat;
      if (maxSat) params.maxSat = maxSat;

      const res = await api.get<PageResponse<University>>("/universities", { params });
      setUniversities(res.data.content);
      setTotalElements(res.data.totalElements);
      setTotalPages(res.data.totalPages);
      setCurrentPage(res.data.number);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [search, state, type, minTuition, maxTuition, minAcceptance, maxAcceptance, minSat, maxSat, sortBy, sortDir]);

  useEffect(() => {
    fetchData(0);
  }, [fetchData]);

  useEffect(() => {
    if (user) {
      api.get<University[]>("/favorites").then((res) => {
        setFavoriteIds(new Set(res.data.map((u) => u.slug)));
      }).catch(() => {});
    }
  }, [user]);

  const toggleFavorite = async (slug: string) => {
    if (!user) {
      router.push("/login");
      return;
    }
    try {
      if (favoriteIds.has(slug)) {
        await api.delete(`/favorites/${slug}`);
        setFavoriteIds((prev) => { const s = new Set(prev); s.delete(slug); return s; });
      } else {
        await api.post(`/favorites/${slug}`);
        setFavoriteIds((prev) => new Set(prev).add(slug));
      }
    } catch {
      // ignore
    }
  };

  const clearFilters = () => {
    setSearch(""); setState(""); setType(""); setMinTuition(""); setMaxTuition("");
    setMinAcceptance(""); setMaxAcceptance(""); setMinSat(""); setMaxSat("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">{t("search.title", locale)}</h1>
        <p className="text-muted-foreground mt-1">
          {totalElements} {t("search.results", locale)}
        </p>
      </div>

      {/* Search + Sort bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("hero.search.placeholder", locale)}
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all ${showFilters ? "bg-primary text-white border-primary" : "bg-white border-border hover:border-primary/30"}`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">{t("search.filters", locale)}</span>
          </button>
          <select
            value={`${sortBy}-${sortDir}`}
            onChange={(e) => { const [s, d] = e.target.value.split("-"); setSortBy(s); setSortDir(d); }}
            className="px-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="ranking-asc">{t("search.sort.ranking", locale)} ↑</option>
            <option value="ranking-desc">{t("search.sort.ranking", locale)} ↓</option>
            <option value="tuition-asc">{t("search.sort.tuition", locale)} ↑</option>
            <option value="tuition-desc">{t("search.sort.tuition", locale)} ↓</option>
            <option value="acceptance-asc">{t("search.sort.acceptance", locale)} ↑</option>
            <option value="acceptance-desc">{t("search.sort.acceptance", locale)} ↓</option>
            <option value="name-asc">{t("search.sort.name", locale)} A-Z</option>
          </select>
        </div>
      </div>

      {/* Filters panel */}
      {showFilters && (
        <div className="bg-white rounded-2xl border border-border p-6 mb-6 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">{t("search.filters", locale)}</h3>
            <button onClick={clearFilters} className="text-sm text-primary hover:text-primary-light transition-colors">
              {t("search.clearFilters", locale)}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* State */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1.5">{t("filter.state", locale)}</label>
              <select value={state} onChange={(e) => setState(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="">{t("filter.all", locale)}</option>
                {US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {/* Type */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1.5">{t("filter.type", locale)}</label>
              <select value={type} onChange={(e) => setType(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="">{t("filter.all", locale)}</option>
                {UNIVERSITY_TYPES.map((tp) => <option key={tp} value={tp}>{t(`filter.type.${tp}`, locale)}</option>)}
              </select>
            </div>

            {/* Tuition range */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1.5">{t("filter.tuition", locale)}</label>
              <div className="flex gap-2">
                <input type="number" placeholder="Min" value={minTuition} onChange={(e) => setMinTuition(e.target.value)}
                  className="w-1/2 px-3 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/30" />
                <input type="number" placeholder="Max" value={maxTuition} onChange={(e) => setMaxTuition(e.target.value)}
                  className="w-1/2 px-3 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
            </div>

            {/* Acceptance Rate */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1.5">{t("filter.acceptance", locale)} (%)</label>
              <div className="flex gap-2">
                <input type="number" placeholder="Min %" value={minAcceptance} onChange={(e) => setMinAcceptance(e.target.value)}
                  className="w-1/2 px-3 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/30" />
                <input type="number" placeholder="Max %" value={maxAcceptance} onChange={(e) => setMaxAcceptance(e.target.value)}
                  className="w-1/2 px-3 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
            </div>

            {/* SAT Range */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1.5">{t("filter.sat", locale)}</label>
              <div className="flex gap-2">
                <input type="number" placeholder="Min" value={minSat} onChange={(e) => setMinSat(e.target.value)}
                  className="w-1/2 px-3 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/30" />
                <input type="number" placeholder="Max" value={maxSat} onChange={(e) => setMaxSat(e.target.value)}
                  className="w-1/2 px-3 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-border/50 p-5 animate-pulse">
              <div className="h-2 bg-muted rounded mb-4" />
              <div className="h-5 bg-muted rounded w-3/4 mb-2" />
              <div className="h-4 bg-muted rounded w-1/2 mb-4" />
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="h-16 bg-muted rounded-xl" />
                <div className="h-16 bg-muted rounded-xl" />
              </div>
              <div className="h-10 bg-muted rounded-xl" />
            </div>
          ))}
        </div>
      ) : universities.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-lg text-muted-foreground">{t("search.noResults", locale)}</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {universities.map((uni, i) => (
              <UniversityCard
                key={uni.slug}
                university={uni}
                index={i}
                isFavorite={favoriteIds.has(uni.slug)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <button
                onClick={() => fetchData(currentPage - 1)}
                disabled={currentPage === 0}
                className="p-2.5 rounded-xl border border-border hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: Math.min(totalPages, 7) }).map((_, i) => {
                let pageNum: number;
                if (totalPages <= 7) { pageNum = i; }
                else if (currentPage < 4) { pageNum = i; }
                else if (currentPage > totalPages - 4) { pageNum = totalPages - 7 + i; }
                else { pageNum = currentPage - 3 + i; }
                return (
                  <button
                    key={pageNum}
                    onClick={() => fetchData(pageNum)}
                    className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${
                      currentPage === pageNum
                        ? "bg-primary text-white"
                        : "border border-border hover:bg-muted"
                    }`}
                  >
                    {pageNum + 1}
                  </button>
                );
              })}
              <button
                onClick={() => fetchData(currentPage + 1)}
                disabled={currentPage >= totalPages - 1}
                className="p-2.5 rounded-xl border border-border hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-[60vh]"><div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" /></div>}>
      <SearchPageContent />
    </Suspense>
  );
}
