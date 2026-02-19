"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { t } from "@/lib/i18n";
import api, { University } from "@/lib/api";
import {
  MapPin, ExternalLink, Heart, ArrowLeft, GraduationCap,
  DollarSign, Users, Building, Trophy, TrendingUp, Briefcase
} from "lucide-react";
import Link from "next/link";

export default function UniversityDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { locale } = useLanguage();
  const { user } = useAuth();
  const router = useRouter();
  const [university, setUniversity] = useState<University | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    api.get<University>(`/universities/${id}`)
      .then((res) => setUniversity(res.data))
      .catch(() => router.push("/search"))
      .finally(() => setLoading(false));

    if (user) {
      api.get<{ isFavorite: boolean }>(`/favorites/check/${id}`)
        .then((res) => setIsFavorite(res.data.isFavorite))
        .catch(() => {});
    }
  }, [id, user, router]);

  const toggleFavorite = async () => {
    if (!user) { router.push("/login"); return; }
    try {
      if (isFavorite) {
        await api.delete(`/favorites/${id}`);
        setIsFavorite(false);
      } else {
        await api.post(`/favorites/${id}`);
        setIsFavorite(true);
      }
    } catch { /* ignore */ }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!university) return null;

  const formatCurrency = (amount: number | null) =>
    amount ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount) : "N/A";

  const formatPercent = (val: number | null) =>
    val ? `${(val * 100).toFixed(1)}%` : "N/A";

  const degreeLabel = (deg: number | null) => {
    if (deg === null || deg === undefined) return "N/A";
    return t(`detail.degree.${deg}`, locale);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back button */}
      <Link href="/search" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" />
        {t("detail.backToSearch", locale)}
      </Link>

      {/* Header */}
      <div className="bg-gradient-to-r from-primary-dark via-primary to-primary-light rounded-3xl p-8 sm:p-10 text-white mb-8">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
          <div>
            {university.ranking > 0 && (
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-sm font-medium mb-3">
                #{university.ranking} {t("card.ranking", locale)}
              </span>
            )}
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">{university.name}</h1>
            <div className="flex items-center gap-2 text-white/80">
              <MapPin className="w-4 h-4" />
              <span>{university.city}, {university.state} {university.zip}</span>
            </div>
            {university.type && (
              <span className="inline-block mt-3 px-3 py-1 rounded-full bg-white/10 text-sm">
                {t(`filter.type.${university.type}`, locale)}
              </span>
            )}
          </div>
          <button
            onClick={toggleFavorite}
            className={`shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all ${
              isFavorite
                ? "bg-white text-red-500"
                : "bg-white/20 text-white hover:bg-white/30"
            }`}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? "fill-red-500" : ""}`} />
            {isFavorite ? t("card.removeFavorite", locale) : t("card.addFavorite", locale)}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Admissions stats */}
          <div className="bg-white rounded-2xl border border-border p-6">
            <h2 className="text-xl font-semibold mb-4">{t("detail.admissions", locale)}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <StatCard icon={<Trophy className="w-5 h-5 text-accent-orange" />} label={t("detail.acceptanceRate", locale)} value={formatPercent(university.acceptanceRate)} />
              <StatCard icon={<GraduationCap className="w-5 h-5 text-accent-green" />} label={t("detail.avgSat", locale)} value={university.avgSat ? String(university.avgSat) : "N/A"} />
              <StatCard icon={<GraduationCap className="w-5 h-5 text-blue-500" />} label={t("detail.avgAct", locale)} value={university.avgAct ? String(university.avgAct) : "N/A"} />
              <StatCard icon={<Users className="w-5 h-5 text-primary" />} label={t("detail.enrollment", locale)} value={university.enrollment ? university.enrollment.toLocaleString() : "N/A"} />
            </div>
          </div>

          {/* Costs */}
          <div className="bg-white rounded-2xl border border-border p-6">
            <h2 className="text-xl font-semibold mb-4">{t("detail.costs", locale)}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard icon={<DollarSign className="w-5 h-5 text-accent-green" />} label={t("detail.tuitionInState", locale)} value={formatCurrency(university.tuitionInState)} />
              <StatCard icon={<DollarSign className="w-5 h-5 text-accent-orange" />} label={t("detail.tuitionOutState", locale)} value={formatCurrency(university.tuitionOutState)} />
              <StatCard icon={<Building className="w-5 h-5 text-primary" />} label={t("detail.roomBoard", locale)} value={formatCurrency(university.roomAndBoard)} />
            </div>
          </div>

          {/* Outcomes */}
          <div className="bg-white rounded-2xl border border-border p-6">
            <h2 className="text-xl font-semibold mb-4">{t("detail.outcomes", locale)}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard icon={<Briefcase className="w-5 h-5 text-accent-green" />} label={t("detail.medianEarnings", locale)} value={university.medianEarnings ? formatCurrency(university.medianEarnings) : "N/A"} />
              <StatCard icon={<DollarSign className="w-5 h-5 text-red-500" />} label={t("detail.medianDebt", locale)} value={university.medianDebt ? formatCurrency(university.medianDebt) : "N/A"} />
              <StatCard icon={<TrendingUp className="w-5 h-5 text-primary" />} label={t("detail.retentionRate", locale)} value={formatPercent(university.retentionRate)} />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-border p-6">
            <h3 className="font-semibold mb-4">{t("detail.quickFacts", locale)}</h3>
            <div className="space-y-3">
              <Fact icon={<Users className="w-4 h-4" />} label={t("detail.enrollment", locale)} value={university.enrollment ? university.enrollment.toLocaleString() : "N/A"} />
              <Fact icon={<GraduationCap className="w-4 h-4" />} label={t("detail.highestDegree", locale)} value={degreeLabel(university.highestDegree)} />
              <Fact icon={<Building className="w-4 h-4" />} label={t("detail.avgFacSalary", locale)} value={university.avgFacultySalary ? `$${university.avgFacultySalary.toLocaleString()}/mo` : "N/A"} />
              <Fact icon={<Users className="w-4 h-4" />} label={t("detail.pctFullTime", locale)} value={formatPercent(university.pctFullTimeFaculty)} />
              {university.accreditation && (
                <div className="py-2 border-t border-border/50">
                  <p className="text-xs text-muted-foreground mb-1">{t("detail.accreditation", locale)}</p>
                  <p className="text-sm font-medium leading-snug">{university.accreditation}</p>
                </div>
              )}
            </div>
          </div>

          {/* Links */}
          <div className="bg-white rounded-2xl border border-border p-6 space-y-3">
            <h3 className="font-semibold mb-2">{t("detail.links", locale)}</h3>
            {university.websiteUrl && (
              <a href={university.websiteUrl.startsWith("http") ? university.websiteUrl : `https://${university.websiteUrl}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-primary/5 text-primary hover:bg-primary/10 transition-colors text-sm font-medium">
                <ExternalLink className="w-4 h-4" />
                {t("detail.website", locale)}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="p-4 rounded-xl bg-muted/50 text-center">
      <div className="flex justify-center mb-2">{icon}</div>
      <p className="text-xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
    </div>
  );
}

function Fact({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-t border-border/50">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        {icon}
        {label}
      </div>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}
