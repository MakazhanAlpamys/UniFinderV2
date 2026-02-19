"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/lib/i18n";
import api, { University } from "@/lib/api";
import { GraduationCap, Filter, Search } from "lucide-react";

const TYPES = ["Public", "Private", "For-Profit"];
const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY","DC"
];

export default function RecommendPage() {
  const { locale } = useLanguage();
  const [minSat, setMinSat] = useState(1000);
  const [maxTuition, setMaxTuition] = useState(40000);
  const [state, setState] = useState("");
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<University[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResults([]);
    try {
      const params: Record<string, string> = { minSat: String(minSat), maxTuition: String(maxTuition) };
      if (state) params.state = state;
      if (type) params.type = type;
      const res = await api.get<University[]>("/universities/recommend", { params });
      setResults(res.data);
    } catch {}
    setLoading(false);
  };

  const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
        <Filter className="w-8 h-8 text-primary" />
        {t("recommend.title", locale)}
      </h1>

      <form onSubmit={handleSubmit} className="bg-card rounded-2xl border border-border p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1.5">{t("calc.satScore", locale)}</label>
          <input type="range" min={800} max={1600} step={10} value={minSat} onChange={e => setMinSat(Number(e.target.value))} className="w-full accent-primary" />
          <div className="text-right text-sm font-semibold text-foreground">{minSat}+</div>
        </div>
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1.5">{t("calc.tuition", locale)}</label>
          <input type="range" min={5000} max={80000} step={1000} value={maxTuition} onChange={e => setMaxTuition(Number(e.target.value))} className="w-full accent-primary" />
          <div className="text-right text-sm font-semibold text-foreground">{fmt(maxTuition)}</div>
        </div>
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1.5">{t("filter.state", locale)}</label>
          <select value={state} onChange={e => setState(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary/30">
            <option value="">{t("filter.all", locale)}</option>
            {US_STATES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1.5">{t("filter.type", locale)}</label>
          <select value={type} onChange={e => setType(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary/30">
            <option value="">{t("filter.all", locale)}</option>
            {TYPES.map(tp => <option key={tp} value={tp}>{t(`filter.type.${tp}`, locale)}</option>)}
          </select>
        </div>
        <div className="md:col-span-2 flex justify-end">
          <button type="submit" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-light transition-colors">
            <Search className="w-4 h-4" /> {t("recommend.button", locale)}
          </button>
        </div>
      </form>

      <div>
        {loading && <div className="text-center py-10 text-muted-foreground">{t("common.loading", locale)}</div>}
        {!loading && results.length === 0 && <div className="text-center py-10 text-muted-foreground">{t("recommend.noResults", locale)}</div>}
        {!loading && results.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {results.map((uni) => (
              <div key={uni.slug} className="bg-card rounded-2xl border border-border p-5">
                <a href={`/universities/${uni.slug}`} className="font-bold text-primary hover:underline text-lg">{uni.name}</a>
                <div className="text-sm text-muted-foreground mt-1">{uni.city}, {uni.state}</div>
                <div className="flex gap-3 mt-2 text-xs">
                  {uni.tuitionOutState > 0 && <span>{t("card.tuition", locale)}: <b>{fmt(uni.tuitionOutState)}</b></span>}
                  {uni.acceptanceRate > 0 && <span>{t("card.acceptance", locale)}: <b>{(uni.acceptanceRate * 100).toFixed(0)}%</b></span>}
                </div>
                {uni.ranking > 0 && <p className="text-xs mt-1 text-orange-500 font-medium">#{uni.ranking} {t("card.ranking", locale)}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
