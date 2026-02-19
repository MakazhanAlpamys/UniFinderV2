"use client";

import { GraduationCap } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/lib/i18n";

export function Footer() {
  const { locale } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-6 h-6 text-accent-green" />
              <span className="text-lg font-bold text-white">UniFinder</span>
            </div>
            <p className="text-sm text-white/60 max-w-xs">
              {t("footer.description", locale)}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">
              {t("footer.quickLinks", locale)}
            </h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/search" className="hover:text-white transition-colors">{t("footer.searchUniversities", locale)}</a></li>
              <li><a href="/favorites" className="hover:text-white transition-colors">{t("footer.favorites", locale)}</a></li>
              <li><a href="/dashboard" className="hover:text-white transition-colors">{t("footer.dashboard", locale)}</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">
              {t("footer.resources", locale)}
            </h3>
            <ul className="space-y-2 text-sm">
              <li><a href="https://www.commonapp.org" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Common App</a></li>
              <li><a href="https://www.collegeboard.org" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">College Board</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/10 text-center text-sm text-white/40">
          © {year} UniFinder. {t("footer.rights", locale)}
        </div>
      </div>
    </footer>
  );
}
