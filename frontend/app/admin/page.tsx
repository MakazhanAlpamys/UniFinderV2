"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/lib/i18n";
import api from "@/lib/api";
import { Shield, Users, GraduationCap, Heart, Activity, Trash2, ShieldCheck, ShieldOff } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts";

const CHART_COLORS = ["#6366f1", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316", "#06b6d4", "#84cc16"];

interface Stats {
  totalUniversities: number;
  totalUsers: number;
  totalFavorites: number;
}

interface AdminUser {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  createdAt: string;
}

interface Analytics {
  byType: Record<string, number>;
  topStates: { state: string; count: number }[];
  avgTuitionByType: Record<string, number>;
  acceptanceDistribution: { label: string; count: number }[];
  tuitionDistribution: { label: string; count: number }[];
}

export default function AdminPage() {
  const { user, isLoading: authLoading } = useAuth();
  const { locale } = useLanguage();
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"stats" | "users" | "monitoring">("stats");

  useEffect(() => {
    if (!authLoading && (!user || user.role !== "ADMIN")) {
      router.push("/");
      return;
    }
    if (user && user.role === "ADMIN") {
      Promise.all([
        api.get<Stats>("/admin/stats"),
        api.get<AdminUser[]>("/admin/users"),
        api.get<Analytics>("/admin/analytics"),
      ]).then(([statsRes, usersRes, analyticsRes]) => {
        setStats(statsRes.data);
        setUsers(usersRes.data);
        setAnalytics(analyticsRes.data);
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

  const tabs = [
    { key: "stats" as const, label: t("admin.stats", locale), icon: Shield },
    { key: "users" as const, label: t("admin.users", locale), icon: Users },
    { key: "monitoring" as const, label: t("admin.monitoring", locale), icon: Activity },
  ];

  const pieData = analytics ? Object.entries(analytics.byType).map(([name, value]) => ({ name, value })) : [];
  const avgTuitionData = analytics ? Object.entries(analytics.avgTuitionByType).map(([name, value]) => ({ name, value: Math.round(value) })) : [];

  const handleDeleteUser = async (u: AdminUser) => {
    if (!confirm(t("admin.confirmDelete", locale))) return;
    try {
      await api.delete(`/admin/users/${u.id}`);
      setUsers((prev) => prev.filter((x) => x.id !== u.id));
      if (stats) setStats({ ...stats, totalUsers: stats.totalUsers - 1 });
    } catch { /* ignore */ }
  };

  const handleChangeRole = async (u: AdminUser) => {
    const newRole = u.role === "ADMIN" ? "USER" : "ADMIN";
    try {
      const res = await api.put<AdminUser>(`/admin/users/${u.id}/role`, { role: newRole });
      setUsers((prev) => prev.map((x) => x.id === u.id ? { ...x, role: res.data.role } : x));
    } catch { /* ignore */ }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 sm:mb-8 flex items-center gap-3">
        <Shield className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
        {t("admin.title", locale)}
      </h1>

      {/* Tabs — scrollable on mobile */}
      <div className="flex gap-1 mb-6 sm:mb-8 bg-muted rounded-xl p-1 overflow-x-auto w-full sm:w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === tab.key ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Stats Tab */}
      {activeTab === "stats" && stats && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-card rounded-2xl border border-border p-5 sm:p-6 text-center">
            <GraduationCap className="w-9 h-9 sm:w-10 sm:h-10 text-primary mx-auto mb-3" />
            <p className="text-2xl sm:text-3xl font-bold text-foreground">{stats.totalUniversities}</p>
            <p className="text-sm text-muted-foreground mt-1">{t("admin.totalUniversities", locale)}</p>
          </div>
          <div className="bg-card rounded-2xl border border-border p-5 sm:p-6 text-center">
            <Users className="w-9 h-9 sm:w-10 sm:h-10 text-accent-green mx-auto mb-3" />
            <p className="text-2xl sm:text-3xl font-bold text-foreground">{stats.totalUsers}</p>
            <p className="text-sm text-muted-foreground mt-1">{t("admin.totalUsers", locale)}</p>
          </div>
          <div className="bg-card rounded-2xl border border-border p-5 sm:p-6 text-center">
            <Heart className="w-9 h-9 sm:w-10 sm:h-10 text-red-500 mx-auto mb-3" />
            <p className="text-2xl sm:text-3xl font-bold text-foreground">{stats.totalFavorites}</p>
            <p className="text-sm text-muted-foreground mt-1">{t("admin.totalFavorites", locale)}</p>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === "users" && (
        <>
          {/* Desktop table */}
          <div className="hidden md:block bg-card rounded-2xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">ID</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Email</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">{t("auth.firstName", locale)}</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">{t("auth.lastName", locale)}</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">{t("admin.role", locale)}</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">{t("admin.registered", locale)}</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">{t("admin.actions", locale)}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {users.map((u) => {
                    const isSelf = u.email === user?.email;
                    return (
                      <tr key={u.id} className="hover:bg-muted/20 transition-colors">
                        <td className="py-3 px-4 text-foreground">{u.id}</td>
                        <td className="py-3 px-4 text-foreground">{u.email}</td>
                        <td className="py-3 px-4 text-foreground">{u.firstName || "—"}</td>
                        <td className="py-3 px-4 text-foreground">{u.lastName || "—"}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${u.role === "ADMIN" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-muted-foreground">{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "—"}</td>
                        <td className="py-3 px-4">
                          {!isSelf && (
                            <div className="flex items-center gap-1.5">
                              <button onClick={() => handleChangeRole(u)}
                                title={u.role === "ADMIN" ? t("admin.makeUser", locale) : t("admin.makeAdmin", locale)}
                                className="p-1.5 rounded-lg hover:bg-primary/10 text-primary transition-colors">
                                {u.role === "ADMIN" ? <ShieldOff className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                              </button>
                              <button onClick={() => handleDeleteUser(u)}
                                title={t("admin.deleteUser", locale)}
                                className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-3">
            {users.map((u) => {
              const isSelf = u.email === user?.email;
              return (
                <div key={u.id} className="bg-card rounded-2xl border border-border p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-foreground truncate">
                        {u.firstName || u.lastName ? `${u.firstName || ""} ${u.lastName || ""}`.trim() : "—"}
                      </p>
                      <p className="text-sm text-muted-foreground truncate">{u.email}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium shrink-0 ml-2 ${u.role === "ADMIN" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                      {u.role}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-muted-foreground">
                      ID: {u.id} · {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "—"}
                    </span>
                    {!isSelf && (
                      <div className="flex items-center gap-1">
                        <button onClick={() => handleChangeRole(u)}
                          className="p-1.5 rounded-lg hover:bg-primary/10 text-primary transition-colors">
                          {u.role === "ADMIN" ? <ShieldOff className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                        </button>
                        <button onClick={() => handleDeleteUser(u)}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Monitoring Tab */}
      {activeTab === "monitoring" && analytics && (
        <div className="space-y-6 sm:space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-card rounded-2xl border border-border p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4">{t("admin.byType", locale)}</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}
                    label={(props) => `${props.name ?? ""} ${((props.percent ?? 0) * 100).toFixed(0)}%`}>
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-card rounded-2xl border border-border p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4">{t("admin.avgTuition", locale)}</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={avgTuitionData} margin={{ top: 5, right: 10, bottom: 5, left: 10 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} width={50} />
                  <Tooltip formatter={(value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Number(value))} />
                  <Bar dataKey="value" fill="#6366f1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-card rounded-2xl border border-border p-4 sm:p-6">
            <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4">{t("admin.topStates", locale)}</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics.topStates} margin={{ top: 5, right: 10, bottom: 5, left: 10 }} layout="vertical">
                <XAxis type="number" />
                <YAxis dataKey="state" type="category" width={35} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#10b981" radius={[0, 6, 6, 0]} name={t("admin.count", locale)} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-card rounded-2xl border border-border p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4">{t("admin.acceptanceDist", locale)}</h3>
              <ResponsiveContainer width="100%" height={230}>
                <BarChart data={analytics.acceptanceDistribution} margin={{ top: 5, right: 10, bottom: 5, left: 10 }}>
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis width={40} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#f59e0b" radius={[6, 6, 0, 0]} name={t("admin.count", locale)} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-card rounded-2xl border border-border p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4">{t("admin.tuitionDist", locale)}</h3>
              <ResponsiveContainer width="100%" height={230}>
                <BarChart data={analytics.tuitionDistribution} margin={{ top: 5, right: 10, bottom: 5, left: 10 }}>
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis width={40} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#ef4444" radius={[6, 6, 0, 0]} name={t("admin.count", locale)} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
