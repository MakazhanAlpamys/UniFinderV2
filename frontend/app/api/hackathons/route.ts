import { NextResponse } from "next/server";

export async function GET() {
  const res = await fetch("https://hackathons.hackclub.com/api/events/upcoming", {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    return NextResponse.json([], { status: res.status });
  }

  const data = await res.json();
  return NextResponse.json(data);
}
