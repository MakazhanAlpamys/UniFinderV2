"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/lib/i18n";
import { University } from "@/lib/api";
import { MapPin, DollarSign, Percent, Heart } from "lucide-react";

interface Props {
  university: University;
  isFavorite?: boolean;
  onToggleFavorite?: (slug: string) => void;
  index?: number;
}

export function UniversityCard({ university, isFavorite, onToggleFavorite, index = 0 }: Props) {
  const { locale } = useLanguage();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
  };

  const gradients = [
    "from-blue-500 to-indigo-600",
    "from-emerald-500 to-teal-600",
    "from-orange-400 to-rose-500",
    "from-violet-500 to-purple-600",
    "from-cyan-500 to-blue-600",
    "from-pink-500 to-rose-600",
  ];

  return (
    <div
      className="group bg-white rounded-2xl border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 overflow-hidden animate-fade-in"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Top gradient bar */}
      <div className={`h-2 bg-gradient-to-r ${gradients[index % gradients.length]}`} />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <Link href={`/universities/${university.slug}`}>
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                {university.name}
              </h3>
            </Link>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{university.city}, {university.state}</span>
            </div>
          </div>
          {onToggleFavorite && (
            <button
              onClick={(e) => { e.preventDefault(); onToggleFavorite(university.slug); }}
              className="p-2 rounded-full hover:bg-red-50 transition-colors shrink-0"
              title={isFavorite ? t("card.removeFavorite", locale) : t("card.addFavorite", locale)}
            >
              <Heart
                className={`w-5 h-5 transition-colors ${isFavorite ? "fill-red-500 text-red-500" : "text-muted-foreground hover:text-red-400"}`}
              />
            </button>
          )}
        </div>

        {/* Type badge */}
        <div className="mb-4">
          <span className="inline-block px-2.5 py-0.5 text-xs font-medium rounded-full bg-primary/10 text-primary">
            {university.type ? t(`filter.type.${university.type}`, locale) : "University"}
          </span>
          {university.ranking > 0 && (
            <span className="inline-block ml-2 px-2.5 py-0.5 text-xs font-medium rounded-full bg-accent-orange/10 text-accent-orange">
              #{university.ranking}
            </span>
          )}
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-muted/50">
            <DollarSign className="w-4 h-4 text-accent-green shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">{t("card.tuition", locale)}</p>
              <p className="text-sm font-semibold">{university.tuitionOutState ? formatCurrency(university.tuitionOutState) : "N/A"}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-muted/50">
            <Percent className="w-4 h-4 text-blue-500 shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">{t("card.acceptance", locale)}</p>
              <p className="text-sm font-semibold">{university.acceptanceRate ? `${(university.acceptanceRate * 100).toFixed(1)}%` : "N/A"}</p>
            </div>
          </div>
        </div>

        {/* SAT & enrollment */}
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
          {university.avgSat > 0 && (
            <span>SAT: <span className="font-semibold text-foreground">{university.avgSat}</span></span>
          )}
          {university.enrollment > 0 && (
            <span>{t("detail.enrollment", locale)}: <span className="font-semibold text-foreground">{university.enrollment.toLocaleString()}</span></span>
          )}
        </div>

        {/* CTA */}
        <Link
          href={`/universities/${university.slug}`}
          className="block w-full text-center py-2.5 rounded-xl text-sm font-medium text-primary bg-primary/5 hover:bg-primary hover:text-white transition-all duration-200"
        >
          {t("card.details", locale)}
        </Link>
      </div>
    </div>
  );
}
