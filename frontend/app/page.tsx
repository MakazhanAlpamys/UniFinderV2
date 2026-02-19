"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/lib/i18n";
import api, { University } from "@/lib/api";
import { UniversityCard } from "@/components/UniversityCard";
import { Search, GraduationCap, Filter, Globe, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const { locale } = useLanguage();
  const router = useRouter();
  const [popular, setPopular] = useState<University[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    api.get<University[]>("/universities/popular").then((res) => setPopular(res.data)).catch(() => {});
    api.get<number>("/universities/count").then((res) => setTotalCount(res.data)).catch(() => {});
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/search?search=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-primary-light">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent-green/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-orange/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium mb-6 animate-fade-in">
              <GraduationCap className="w-4 h-4" />
              {t("hero.trusted", locale)}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-slide-up">
              {t("hero.title", locale)}
            </h1>

            <p className="text-lg sm:text-xl text-white/70 mb-10 animate-slide-up" style={{ animationDelay: "100ms" }}>
              {t("hero.subtitle", locale)}
            </p>

            <form onSubmit={handleSearch} className="animate-slide-up" style={{ animationDelay: "200ms" }}>
              <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t("hero.search.placeholder", locale)}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-foreground placeholder:text-muted-foreground shadow-xl focus:outline-none focus:ring-2 focus:ring-accent-green text-base"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-4 rounded-2xl bg-accent-green text-white font-semibold hover:bg-emerald-600 transition-colors shadow-xl hover:shadow-2xl flex items-center justify-center gap-2"
                >
                  {t("hero.search.button", locale)}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative -mt-8 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: GraduationCap, value: totalCount > 0 ? `${totalCount}+` : "6000+", label: t("stats.universities", locale), color: "text-primary" },
              { icon: Filter, value: "10+", label: t("stats.filters", locale), color: "text-accent-green" },
              { icon: Globe, value: "50+", label: t("stats.states", locale), color: "text-accent-orange" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-lg border border-border/50 text-center hover:shadow-xl transition-shadow animate-slide-up"
                style={{ animationDelay: `${300 + i * 100}ms` }}
              >
                <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Universities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-foreground">{t("popular.title", locale)}</h2>
            <p className="text-muted-foreground mt-2">{t("popular.subtitle", locale)}</p>
          </div>
          <Link
            href="/search"
            className="hidden sm:flex items-center gap-1 text-primary font-medium hover:text-primary-light transition-colors"
          >
            {t("popular.viewAll", locale)}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {popular.slice(0, 8).map((uni, i) => (
            <UniversityCard key={uni.slug} university={uni} index={i} />
          ))}
        </div>

        {popular.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            {t("common.loading", locale)}
          </div>
        )}

        <div className="sm:hidden mt-8 text-center">
          <Link
            href="/search"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary-light transition-colors"
          >
            {t("popular.viewAll", locale)}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
