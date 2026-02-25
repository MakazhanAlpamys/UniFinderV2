import { describe, it, expect, beforeEach } from "vitest";
import api from "@/lib/api";

describe("API instance", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("has correct baseURL", () => {
    expect(api.defaults.baseURL).toBe("http://localhost:8080/api");
  });

  it("attaches token from localStorage to requests", async () => {
    localStorage.setItem("token", "test-jwt-token");

    // Trigger the interceptor by creating a config
    const config = await api.interceptors.request.handlers[0].fulfilled!({
      headers: {} as any,
    } as any);

    expect(config.headers.Authorization).toBe("Bearer test-jwt-token");
  });

  it("does not attach token when not present", async () => {
    const config = await api.interceptors.request.handlers[0].fulfilled!({
      headers: {} as any,
    } as any);

    expect(config.headers.Authorization).toBeUndefined();
  });
});
