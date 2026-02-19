"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/lib/i18n";
import api, { University } from "@/lib/api";
import { UniversityCard } from "@/components/UniversityCard";
import { Heart, GitCompareArrows, X, Table, BarChart3 } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
} from "recharts";

const COLORS = ["#6366f1", "#f59e0b", "#10b981", "#ef4444"];

export default function FavoritesPage() {
  const { user, isLoading: authLoading } = useAuth();
  const { locale } = useLanguage();
  const router = useRouter();
  const [favorites, setFavorites] = useState<University[]>([]);
  const [loading, setLoading] = useState(true);
  const [compareIds, setCompareIds] = useState<Set<string>>(new Set());
  const [showCompare, setShowCompare] = useState(false);
  const [compareView, setCompareView] = useState<"table" | "charts">("charts");

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
      return;
    }
    if (user) {
      api.get<University[]>("/favorites")
        .then((res) => setFavorites(res.data))
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [user, authLoading, router]);

  const removeFavorite = async (slug: string) => {
    try {
      await api.delete(`/favorites/${slug}`);
      setFavorites((prev) => prev.filter((u) => u.slug !== slug));
      setCompareIds((prev) => { const s = new Set(prev); s.delete(slug); return s; });
    } catch { /* ignore */ }
  };

  const toggleCompare = (slug: string) => {
    setCompareIds((prev) => {
      const s = new Set(prev);
      if (s.has(slug)) { s.delete(slug); }
      else if (s.size < 4) { s.add(slug); }
      return s;
    });
  };

  const compareUniversities = favorites.filter((u) => compareIds.has(u.slug));

  const formatCurrency = (amount: number | null) =>
    amount ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount) : "N/A";

  // Short name for chart labels (first 20 chars)
  const shortName = (name: string) => name.length > 22 ? name.slice(0, 20) + "…" : name;

  // Bar chart data for tuition comparison
  const tuitionData = compareUniversities.map((u) => ({
    name: shortName(u.name),
    [t("compare.inState", locale)]: u.tuitionInState || 0,
    [t("compare.outState", locale)]: u.tuitionOutState || 0,
    [t("compare.roomBoard", locale)]: u.roomAndBoard || 0,
  }));

  // Radar chart: normalize values to 0-100 scale
  const normalize = (val: number | null, max: number) => val ? Math.min((val / max) * 100, 100) : 0;
  const maxSat = 1600;
  const maxEarnings = Math.max(...compareUniversities.map((u) => u.medianEarnings || 0), 1);

  const radarData = [
    { metric: t("compare.acceptance", locale), ...Object.fromEntries(compareUniversities.map((u) => [shortName(u.name), u.acceptanceRate ? (1 - u.acceptanceRate) * 100 : 0])) },
    { metric: t("compare.sat", locale), ...Object.fromEntries(compareUniversities.map((u) => [shortName(u.name), normalize(u.avgSat, maxSat)])) },
    { metric: t("compare.earnings", locale), ...Object.fromEntries(compareUniversities.map((u) => [shortName(u.name), normalize(u.medianEarnings, maxEarnings)])) },
    { metric: t("compare.retention", locale), ...Object.fromEntries(compareUniversities.map((u) => [shortName(u.name), u.retentionRate ? u.retentionRate * 100 : 0])) },
    { metric: t("card.ranking", locale), ...Object.fromEntries(compareUniversities.map((u) => [shortName(u.name), u.ranking ? Math.max(100 - u.ranking, 0) : 0])) },
  ];

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <Heart className="w-8 h-8 text-red-500" />
            {t("favorites.title", locale)}
          </h1>
          <p className="text-muted-foreground mt-1">{favorites.length} {t("favorites.saved", locale)}</p>
        </div>
        {compareIds.size >= 2 && (
          <button
            onClick={() => setShowCompare(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary-light transition-colors"
          >
            <GitCompareArrows className="w-4 h-4" />
            {t("favorites.compare", locale)} ({compareIds.size})
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20">
          <Heart className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
          <p className="text-lg text-muted-foreground">{t("favorites.empty", locale)}</p>
        </div>
      ) : (
        <>
          <div className="mb-4 text-sm text-muted-foreground">
            {t("favorites.selectHint", locale)}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((uni, i) => (
              <div key={uni.slug} className="relative">
                <label className="absolute top-4 left-4 z-10 flex items-center">
                  <input
                    type="checkbox"
                    checked={compareIds.has(uni.slug)}
                    onChange={() => toggleCompare(uni.slug)}
                    className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
                  />
                </label>
                <UniversityCard
                  university={uni}
                  index={i}
                  isFavorite={true}
                  onToggleFavorite={removeFavorite}
                />
              </div>
            ))}
          </div>
        </>
      )}

      {/* Compare Modal */}
      {showCompare && compareUniversities.length >= 2 && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setShowCompare(false)}>
          <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[85vh] overflow-auto p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">{t("compare.title", locale)}</h2>
              <div className="flex items-center gap-2">
                {/* View toggle */}
                <div className="flex gap-1 bg-muted rounded-lg p-1">
                  <button
                    onClick={() => setCompareView("charts")}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${compareView === "charts" ? "bg-white text-primary shadow-sm" : "text-muted-foreground"}`}
                  >
                    <BarChart3 className="w-4 h-4" />
                    {t("compare.charts", locale)}
                  </button>
                  <button
                    onClick={() => setCompareView("table")}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${compareView === "table" ? "bg-white text-primary shadow-sm" : "text-muted-foreground"}`}
                  >
                    <Table className="w-4 h-4" />
                    {t("compare.table", locale)}
                  </button>
                </div>
                <button onClick={() => setShowCompare(false)} className="p-2 rounded-lg hover:bg-muted transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Charts View */}
            {compareView === "charts" && (
              <div className="space-y-8">
                {/* Tuition Bar Chart */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">{t("compare.tuitionChart", locale)}</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={tuitionData} margin={{ top: 5, right: 20, bottom: 5, left: 20 }}>
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                      <YAxis tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                      <Tooltip formatter={(value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Number(value))} />
                      <Legend />
                      <Bar dataKey={t("compare.inState", locale)} fill="#6366f1" radius={[4, 4, 0, 0]} />
                      <Bar dataKey={t("compare.outState", locale)} fill="#f59e0b" radius={[4, 4, 0, 0]} />
                      <Bar dataKey={t("compare.roomBoard", locale)} fill="#10b981" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Radar Chart */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">{t("compare.radarTitle", locale)}</h3>
                  <ResponsiveContainer width="100%" height={350}>
                    <RadarChart data={radarData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12 }} />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
                      {compareUniversities.map((u, i) => (
                        <Radar
                          key={u.slug}
                          name={shortName(u.name)}
                          dataKey={shortName(u.name)}
                          stroke={COLORS[i]}
                          fill={COLORS[i]}
                          fillOpacity={0.15}
                          strokeWidth={2}
                        />
                      ))}
                      <Legend />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Table View */}
            {compareView === "table" && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-2 text-muted-foreground font-medium w-40"></th>
                      {compareUniversities.map((uni) => (
                        <th key={uni.slug} className="text-center py-3 px-3 font-semibold min-w-[160px] text-foreground">
                          {uni.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {[
                      { label: t("common.location", locale), get: (u: University) => `${u.city}, ${u.state}` },
                      { label: t("common.type", locale), get: (u: University) => t(`filter.type.${u.type}`, locale) },
                      { label: t("card.ranking", locale), get: (u: University) => u.ranking ? `#${u.ranking}` : "N/A" },
                      { label: t("card.tuition", locale), get: (u: University) => formatCurrency(u.tuitionOutState) },
                      { label: t("detail.tuitionInState", locale), get: (u: University) => formatCurrency(u.tuitionInState) },
                      { label: t("detail.roomBoard", locale), get: (u: University) => formatCurrency(u.roomAndBoard) },
                      { label: t("detail.acceptanceRate", locale), get: (u: University) => u.acceptanceRate ? `${(u.acceptanceRate * 100).toFixed(1)}%` : "N/A" },
                      { label: "SAT", get: (u: University) => u.avgSat ? String(u.avgSat) : "N/A" },
                      { label: "ACT", get: (u: University) => u.avgAct ? String(u.avgAct) : "N/A" },
                      { label: t("detail.enrollment", locale), get: (u: University) => u.enrollment ? u.enrollment.toLocaleString() : "N/A" },
                      { label: t("detail.retentionRate", locale), get: (u: University) => u.retentionRate ? `${(u.retentionRate * 100).toFixed(1)}%` : "N/A" },
                      { label: t("detail.medianEarnings", locale), get: (u: University) => u.medianEarnings ? formatCurrency(u.medianEarnings) : "N/A" },
                      { label: t("detail.medianDebt", locale), get: (u: University) => u.medianDebt ? formatCurrency(u.medianDebt) : "N/A" },
                    ].map((row) => (
                      <tr key={row.label}>
                        <td className="py-3 px-2 text-muted-foreground font-medium">{row.label}</td>
                        {compareUniversities.map((uni) => (
                          <td key={uni.slug} className="py-3 px-3 text-center text-foreground">{row.get(uni)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
