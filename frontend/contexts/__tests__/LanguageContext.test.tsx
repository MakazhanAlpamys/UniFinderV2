import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { LanguageProvider, useLanguage } from "@/contexts/LanguageContext";

function TestComponent() {
  const { locale, setLocale } = useLanguage();
  return (
    <div>
      <span data-testid="locale">{locale}</span>
      <button onClick={() => setLocale("ru")}>Switch to Russian</button>
      <button onClick={() => setLocale("kk")}>Switch to Kazakh</button>
    </div>
  );
}

describe("LanguageContext", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("defaults to English locale", () => {
    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>
    );

    expect(screen.getByTestId("locale").textContent).toBe("en");
  });

  it("changes locale when setLocale is called", () => {
    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>
    );

    act(() => {
      screen.getByText("Switch to Russian").click();
    });

    expect(screen.getByTestId("locale").textContent).toBe("ru");
  });

  it("persists locale to localStorage", () => {
    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>
    );

    act(() => {
      screen.getByText("Switch to Kazakh").click();
    });

    expect(localStorage.getItem("locale")).toBe("kk");
  });
});
