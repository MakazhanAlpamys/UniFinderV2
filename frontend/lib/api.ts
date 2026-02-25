import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api",
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;

export interface University {
  slug: string;
  name: string;
  country: string;
  city: string;
  state: string;
  zip: string;
  type: string;
  tuitionInState: number;
  tuitionOutState: number;
  acceptanceRate: number;
  avgSat: number;
  avgAct: number;
  enrollment: number;
  websiteUrl: string;
  imageUrl: string;
  roomAndBoard: number;
  ranking: number;
  retentionRate: number;
  avgFacultySalary: number;
  pctFullTimeFaculty: number;
  medianEarnings: number;
  medianDebt: number;
  latitude: number;
  longitude: number;
  highestDegree: number;
  accreditation: string;
  alias: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface AuthResponse {
  token: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}
