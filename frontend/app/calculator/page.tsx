"use client";

import { useState, useMemo } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/lib/i18n";
import { Calculator, DollarSign, GraduationCap, TrendingDown, Home } from "lucide-react";

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY","DC"
];

export default function CalculatorPage() {
  const { locale } = useLanguage();

  const [tuition, setTuition] = useState(30000);
  const [roomBoard, setRoomBoard] = useState(12000);
  const [isInState, setIsInState] = useState(false);
  const [familyIncome, setFamilyIncome] = useState(60000);
  const [satScore, setSatScore] = useState(1200);
  const [gpa, setGpa] = useState(3.5);

  const results = useMemo(() => {
    const baseCost = tuition + roomBoard;
    // Need-based aid estimate
    let needAid = 0;
    if (familyIncome < 30000) needAid = baseCost * 0.65;
    else if (familyIncome < 48000) needAid = baseCost * 0.50;
    else if (familyIncome < 75000) needAid = baseCost * 0.35;
    else if (familyIncome < 110000) needAid = baseCost * 0.20;
    else if (familyIncome < 150000) needAid = baseCost * 0.08;

    // Merit-based scholarship estimate
    let meritAid = 0;
    if (satScore >= 1500 && gpa >= 3.9) meritAid = baseCost * 0.40;
    else if (satScore >= 1400 && gpa >= 3.7) meritAid = baseCost * 0.25;
    else if (satScore >= 1300 && gpa >= 3.5) meritAid = baseCost * 0.15;
    else if (satScore >= 1200 && gpa >= 3.2) meritAid = baseCost * 0.08;

    // In-state discount
    const inStateDiscount = isInState ? tuition * 0.35 : 0;

    const totalAid = Math.min(needAid + meritAid + inStateDiscount, baseCost * 0.85);
    const netCost = Math.max(baseCost - totalAid, baseCost * 0.15);
    const fourYearCost = netCost * 4;

    return { baseCost, needAid, meritAid, inStateDiscount, totalAid, netCost, fourYearCost };
  }, [tuition, roomBoard, isInState, familyIncome, satScore, gpa]);

  const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <Calculator className="w-8 h-8 text-primary" />
          {t("calc.title", locale)}
        </h1>
        <p className="text-muted-foreground mt-2">{t("calc.subtitle", locale)}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input form */}
        <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
          <h2 className="text-lg font-semibold text-foreground">{t("calc.inputTitle", locale)}</h2>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1.5">{t("calc.tuition", locale)}</label>
            <input type="range" min={5000} max={80000} step={1000} value={tuition}
              onChange={(e) => setTuition(Number(e.target.value))}
              className="w-full accent-primary" />
            <div className="text-right text-sm font-semibold text-foreground">{fmt(tuition)}</div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1.5">{t("calc.roomBoard", locale)}</label>
            <input type="range" min={5000} max={25000} step={500} value={roomBoard}
              onChange={(e) => setRoomBoard(Number(e.target.value))}
              className="w-full accent-primary" />
            <div className="text-right text-sm font-semibold text-foreground">{fmt(roomBoard)}</div>
          </div>

          <div className="flex items-center gap-3">
            <input type="checkbox" id="inState" checked={isInState} onChange={(e) => setIsInState(e.target.checked)}
              className="w-4 h-4 rounded border-border text-primary focus:ring-primary" />
            <label htmlFor="inState" className="text-sm font-medium text-foreground">{t("calc.inState", locale)}</label>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1.5">{t("calc.familyIncome", locale)}</label>
            <input type="range" min={0} max={300000} step={5000} value={familyIncome}
              onChange={(e) => setFamilyIncome(Number(e.target.value))}
              className="w-full accent-primary" />
            <div className="text-right text-sm font-semibold text-foreground">{fmt(familyIncome)}</div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1.5">{t("calc.satScore", locale)}</label>
            <input type="range" min={800} max={1600} step={10} value={satScore}
              onChange={(e) => setSatScore(Number(e.target.value))}
              className="w-full accent-primary" />
            <div className="text-right text-sm font-semibold text-foreground">{satScore}</div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1.5">{t("calc.gpa", locale)}</label>
            <input type="range" min={2.0} max={4.0} step={0.1} value={gpa}
              onChange={(e) => setGpa(Number(e.target.value))}
              className="w-full accent-primary" />
            <div className="text-right text-sm font-semibold text-foreground">{gpa.toFixed(1)}</div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-primary-dark via-primary to-primary-light rounded-2xl p-6 text-white">
            <h2 className="text-lg font-semibold mb-4 opacity-90">{t("calc.results", locale)}</h2>
            <div className="text-4xl font-bold mb-2">{fmt(results.netCost)}<span className="text-lg font-normal opacity-70">/{t("calc.perYear", locale)}</span></div>
            <div className="text-sm opacity-70">{t("calc.fourYear", locale)}: {fmt(results.fourYearCost)}</div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-card rounded-2xl border border-border p-4 text-center">
              <DollarSign className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">{t("calc.stickerPrice", locale)}</p>
              <p className="text-lg font-bold text-foreground">{fmt(results.baseCost)}</p>
            </div>
            <div className="bg-card rounded-2xl border border-border p-4 text-center">
              <TrendingDown className="w-6 h-6 text-accent-green mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">{t("calc.totalAid", locale)}</p>
              <p className="text-lg font-bold text-accent-green">-{fmt(results.totalAid)}</p>
            </div>
            <div className="bg-card rounded-2xl border border-border p-4 text-center">
              <GraduationCap className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">{t("calc.needBased", locale)}</p>
              <p className="text-lg font-bold text-foreground">{fmt(results.needAid)}</p>
            </div>
            <div className="bg-card rounded-2xl border border-border p-4 text-center">
              <Home className="w-6 h-6 text-accent-orange mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">{t("calc.meritBased", locale)}</p>
              <p className="text-lg font-bold text-foreground">{fmt(results.meritAid)}</p>
            </div>
          </div>

          <div className="bg-card rounded-2xl border border-border p-5">
            <h3 className="font-semibold text-foreground mb-3">{t("calc.breakdown", locale)}</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">{t("calc.tuition", locale)}</span><span className="font-medium text-foreground">{fmt(tuition)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">{t("calc.roomBoard", locale)}</span><span className="font-medium text-foreground">{fmt(roomBoard)}</span></div>
              <div className="border-t border-border my-2" />
              <div className="flex justify-between"><span className="text-muted-foreground">{t("calc.needBased", locale)}</span><span className="font-medium text-accent-green">-{fmt(results.needAid)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">{t("calc.meritBased", locale)}</span><span className="font-medium text-accent-green">-{fmt(results.meritAid)}</span></div>
              {results.inStateDiscount > 0 && (
                <div className="flex justify-between"><span className="text-muted-foreground">{t("calc.inStateDisc", locale)}</span><span className="font-medium text-accent-green">-{fmt(results.inStateDiscount)}</span></div>
              )}
              <div className="border-t border-border my-2" />
              <div className="flex justify-between text-base font-bold"><span className="text-foreground">{t("calc.netCost", locale)}</span><span className="text-primary">{fmt(results.netCost)}</span></div>
            </div>
          </div>

          <p className="text-xs text-muted-foreground">{t("calc.disclaimer", locale)}</p>
        </div>
      </div>
    </div>
  );
}
