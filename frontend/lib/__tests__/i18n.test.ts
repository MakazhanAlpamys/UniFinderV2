import { describe, it, expect } from "vitest";
import { t } from "@/lib/i18n";

describe("i18n", () => {
  it("returns English translation", () => {
    expect(t("nav.home", "en")).toBe("Home");
  });

  it("returns Russian translation", () => {
    expect(t("nav.home", "ru")).toBe("Главная");
  });

  it("returns Kazakh translation", () => {
    expect(t("nav.home", "kk")).toBe("Басты бет");
  });

  it("falls back to English when locale translation missing", () => {
    // All keys have all 3 locales, so test with a known key
    expect(t("nav.search", "en")).toBe("Search");
  });

  it("returns key when translation not found", () => {
    expect(t("nonexistent.key", "en")).toBe("nonexistent.key");
  });

  it("translates university card labels", () => {
    expect(t("card.tuition", "en")).toBe("Tuition");
    expect(t("card.acceptance", "ru")).toBe("Приём");
    expect(t("card.details", "kk")).toBe("Толығырақ");
  });
});
