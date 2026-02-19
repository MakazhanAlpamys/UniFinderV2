"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/lib/i18n";
import api, { University } from "@/lib/api";
import Link from "next/link";
import { Heart, User as UserIcon } from "lucide-react";

export default function DashboardPage() {
  const { user, isLoading: authLoading } = useAuth();
  const { locale } = useLanguage();
  const router = useRouter();
  const [favorites, setFavorites] = useState<University[]>([]);
  const [profile, setProfile] = useState<Record<string, string> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) { router.push("/login"); return; }
    if (user) {
      Promise.all([
        api.get<University[]>("/favorites"),
        api.get("/user/profile"),
      ]).then(([favRes, profRes]) => {
        setFavorites(favRes.data);
        setProfile(profRes.data as Record<string, string>);
      }).catch(() => {}).finally(() => setLoading(false));
    }
  }, [user, authLoading, router]);

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-foreground mb-8">{t("dashboard.title", locale)}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile card */}
        <div className="bg-white rounded-2xl border border-border p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
              <UserIcon className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">
                {profile?.firstName || ""} {profile?.lastName || ""}
              </h2>
              <p className="text-sm text-muted-foreground">{profile?.email}</p>
            </div>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-t border-border/50">
              <span className="text-muted-foreground">{t("dashboard.role", locale)}</span>
              <span className="font-medium">{profile?.role}</span>
            </div>
            <div className="flex justify-between py-2 border-t border-border/50">
              <span className="text-muted-foreground">{t("dashboard.favCount", locale)}</span>
              <span className="font-medium">{favorites.length}</span>
            </div>
            <div className="flex justify-between py-2 border-t border-border/50">
              <span className="text-muted-foreground">{t("dashboard.joined", locale)}</span>
              <span className="font-medium">{profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : ""}</span>
            </div>
          </div>
        </div>

        {/* Favorites summary */}
        <div className="bg-white rounded-2xl border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-500" />
              {t("dashboard.favorites", locale)}
            </h2>
            <Link href="/favorites" className="text-sm text-primary hover:text-primary-light transition-colors">
              {t("dashboard.viewAll", locale)}
            </Link>
          </div>
          {favorites.length === 0 ? (
            <p className="text-muted-foreground text-sm py-8 text-center">{t("dashboard.noFavHint", locale)}</p>
          ) : (
            <div className="space-y-2">
              {favorites.slice(0, 5).map((uni) => (
                <Link
                  key={uni.slug}
                  href={`/universities/${uni.slug}`}
                  className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-muted/50 transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium">{uni.name}</p>
                    <p className="text-xs text-muted-foreground">{uni.city}, {uni.state}</p>
                  </div>
                  {uni.ranking > 0 && (
                    <span className="text-xs font-medium text-accent-orange">#{uni.ranking}</span>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
