import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { UniversityCard } from "@/components/UniversityCard";
import type { University } from "@/lib/api";

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

// Mock contexts
vi.mock("@/contexts/LanguageContext", () => ({
  useLanguage: () => ({ locale: "en" }),
}));

const mockUniversity: University = {
  slug: "mit",
  name: "Massachusetts Institute of Technology",
  country: "USA",
  city: "Cambridge",
  state: "MA",
  zip: "02139",
  type: "Private",
  tuitionInState: 55000,
  tuitionOutState: 57986,
  acceptanceRate: 0.039,
  avgSat: 1550,
  avgAct: 35,
  enrollment: 11934,
  websiteUrl: "https://www.mit.edu",
  imageUrl: "",
  roomAndBoard: 18000,
  ranking: 1,
  retentionRate: 0.99,
  avgFacultySalary: 15000,
  pctFullTimeFaculty: 0.92,
  medianEarnings: 124000,
  medianDebt: 12000,
  latitude: 42.3601,
  longitude: -71.0942,
  highestDegree: 4,
  accreditation: "NECHE",
  alias: "MIT",
};

describe("UniversityCard", () => {
  it("renders university name", () => {
    render(<UniversityCard university={mockUniversity} />);
    expect(
      screen.getByText("Massachusetts Institute of Technology")
    ).toBeInTheDocument();
  });

  it("renders city and state", () => {
    render(<UniversityCard university={mockUniversity} />);
    expect(screen.getByText("Cambridge, MA")).toBeInTheDocument();
  });

  it("renders tuition amount", () => {
    render(<UniversityCard university={mockUniversity} />);
    expect(screen.getByText("$57,986")).toBeInTheDocument();
  });

  it("renders acceptance rate", () => {
    render(<UniversityCard university={mockUniversity} />);
    expect(screen.getByText("3.9%")).toBeInTheDocument();
  });

  it("renders ranking badge", () => {
    render(<UniversityCard university={mockUniversity} />);
    expect(screen.getByText("#1")).toBeInTheDocument();
  });

  it("renders SAT score", () => {
    render(<UniversityCard university={mockUniversity} />);
    expect(screen.getByText("1550")).toBeInTheDocument();
  });

  it("renders View Details link", () => {
    render(<UniversityCard university={mockUniversity} />);
    expect(screen.getByText("View Details")).toBeInTheDocument();
  });

  it("calls onToggleFavorite when heart is clicked", async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(
      <UniversityCard
        university={mockUniversity}
        onToggleFavorite={onToggle}
        isFavorite={false}
      />
    );

    const button = screen.getByTitle("Add to Favorites");
    await user.click(button);

    expect(onToggle).toHaveBeenCalledWith("mit");
  });
});
