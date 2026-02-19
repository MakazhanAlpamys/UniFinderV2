"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/lib/i18n";
import { GraduationCap, Menu, X, Globe } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function Navbar() {
  const { user, logout } = useAuth();
  const { locale, setLocale } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const navLinks = [
    { href: "/", label: t("nav.home", locale) },
    { href: "/search", label: t("nav.search", locale) },
    { href: "/map", label: t("nav.map", locale) },
    { href: "/calculator", label: t("nav.calculator", locale) },
    { href: "/recommend", label: t("nav.recommend", locale) },
    { href: "/hackathons", label: t("nav.hackathons", locale) },
  ];

  if (user) {
    navLinks.push({ href: "/favorites", label: t("nav.favorites", locale) });
    navLinks.push({ href: "/dashboard", label: t("nav.dashboard", locale) });
    if (user.role === "ADMIN") {
      navLinks.push({ href: "/admin", label: t("nav.admin", locale) });
    }
  }

  const langLabel = locale === "en" ? "EN" : locale === "ru" ? "RU" : "KK";

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <GraduationCap className="w-8 h-8 text-primary transition-transform group-hover:scale-110" />
            <span className="text-xl font-bold text-primary">UniFinder</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-lg text-sm font-medium text-foreground/70 hover:text-primary hover:bg-primary/5 transition-all"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language toggle */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all"
              >
                <Globe className="w-4 h-4" />
                {langLabel}
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-1 bg-white border border-border rounded-lg shadow-lg py-1 min-w-[130px] z-50">
                  {(["en", "ru", "kk"] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => { setLocale(l); setLangOpen(false); }}
                      className={`block w-full text-left px-4 py-2 text-sm hover:bg-primary/5 transition-colors ${
                        locale === l ? "text-primary font-semibold" : "text-foreground"
                      }`}
                    >
                      {l === "en" ? "English" : l === "ru" ? "Русский" : "Қазақша"}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">
                  {user.firstName || user.email}
                </span>
                <button
                  onClick={logout}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-primary hover:bg-primary-light transition-colors"
                >
                  {t("nav.logout", locale)}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-primary hover:bg-primary/5 transition-colors"
                >
                  {t("nav.login", locale)}
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-primary hover:bg-primary-light transition-colors"
                >
                  {t("nav.register", locale)}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium text-foreground/70 hover:text-primary hover:bg-primary/5 transition-all"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-1 px-4 py-2">
                {(["en", "ru", "kk"] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => { setLocale(l); setMobileOpen(false); }}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all text-center ${
                      locale === l ? "bg-primary text-white" : "bg-muted text-muted-foreground hover:bg-primary/10"
                    }`}
                  >
                    {l === "en" ? "EN" : l === "ru" ? "RU" : "KK"}
                  </button>
                ))}
              </div>
              {user ? (
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="mx-4 mt-2 px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-primary hover:bg-primary-light transition-colors text-center"
                >
                  {t("nav.logout", locale)}
                </button>
              ) : (
                <div className="flex flex-col gap-2 mt-2 px-4">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 rounded-lg text-sm font-medium text-primary hover:bg-primary/5 transition-colors text-center border border-primary"
                  >
                    {t("nav.login", locale)}
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 rounded-lg text-sm font-medium text-white bg-primary hover:bg-primary-light transition-colors text-center"
                  >
                    {t("nav.register", locale)}
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
