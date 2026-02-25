import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Navbar } from "@/components/Navbar";

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

// Mock contexts
const mockAuth = {
  user: null as any,
  logout: vi.fn(),
  token: null,
  login: vi.fn(),
  register: vi.fn(),
  isLoading: false,
};

vi.mock("@/contexts/AuthContext", () => ({
  useAuth: () => mockAuth,
}));

vi.mock("@/contexts/LanguageContext", () => ({
  useLanguage: () => ({ locale: "en", setLocale: vi.fn() }),
}));

describe("Navbar", () => {
  it("renders UniFinder logo", () => {
    render(<Navbar />);
    expect(screen.getByText("UniFinder")).toBeInTheDocument();
  });

  it("renders navigation links", () => {
    render(<Navbar />);
    expect(screen.getAllByText("Home").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Search").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Map").length).toBeGreaterThan(0);
  });

  it("shows login and register when not authenticated", () => {
    mockAuth.user = null;
    render(<Navbar />);
    expect(screen.getAllByText("Login").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Register").length).toBeGreaterThan(0);
  });

  it("shows logout when authenticated", () => {
    mockAuth.user = {
      email: "test@example.com",
      firstName: "John",
      lastName: "Doe",
      role: "USER",
    };
    render(<Navbar />);
    expect(screen.getAllByText("Logout").length).toBeGreaterThan(0);
  });

  it("shows admin link for admin users", () => {
    mockAuth.user = {
      email: "admin@example.com",
      firstName: "Admin",
      lastName: "User",
      role: "ADMIN",
    };
    render(<Navbar />);
    expect(screen.getAllByText("Admin").length).toBeGreaterThan(0);
  });
});
