# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

UniFinder is a full-stack university search and discovery platform. Users can search, filter, and compare US universities, save favorites, and get recommendations. Supports three languages (English, Russian, Kazakh).

## Repository Structure

- `/frontend` — Next.js 16 (React 19, TypeScript, Tailwind CSS 4)
- `/backend` — Spring Boot 4 (Java 21, Maven, PostgreSQL, JWT auth)

## Development Commands

### Frontend (from `/frontend`)
```bash
npm run dev      # Start dev server on localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```

### Backend (from `/backend`)
```bash
./mvnw spring-boot:run    # Start dev server on localhost:8080
./mvnw test               # Run tests
./mvnw test -Dtest=ClassName          # Run a single test class
./mvnw test -Dtest=ClassName#method   # Run a single test method
./mvnw package             # Build JAR
```

### Prerequisites
- PostgreSQL database `Unifinder` on localhost:5432 (user: postgres)
- Java 21, Node.js
- Backend must be running for frontend API calls to work

## Architecture

### Frontend

**App Router** (`frontend/app/`): Next.js App Router with pages for home, search, university detail (`/universities/[id]`), map, calculator, recommend, favorites, dashboard, login, register, and admin.

**State Management** (`frontend/contexts/`): React Context providers wrapped via `Providers.tsx`:
- `AuthContext` — JWT auth, stores token in localStorage, exposes login/register/logout
- `LanguageContext` — i18n with `frontend/lib/i18n.ts` translation dictionary (en/ru/kk)

**API Layer** (`frontend/lib/api.ts`): Single Axios instance pointed at `http://localhost:8080/api` with a request interceptor that attaches the JWT Bearer token from localStorage. All TypeScript interfaces for API responses (`University`, `PageResponse`, `AuthResponse`) are defined here.

**Components** (`frontend/components/`): Shared UI — Navbar, Footer, UniversityCard, Providers (context wrapper).

### Backend

**Package**: `com.unifinder.demo` — standard Spring Boot layered architecture.

**Config** (`config/`):
- `SecurityConfig` — Spring Security with JWT stateless sessions, role-based access (USER/ADMIN), CORS for localhost:3000
- `JwtAuthFilter` + `JwtService` — JWT token validation/generation
- `GlobalExceptionHandler` — centralized error handling

**Entities** (`entity/`): `University` (identified by slug), `User`, `Favorite`, with enums `Role` and `UniversityType`. Uses Lombok for boilerplate.

**Services** (`service/`):
- `UniversityService` — search, filtering, sorting, recommendations; uses `UniversityCache` (in-memory cache of all university data)
- `CsvLoaderService` — imports university data from CSV file
- `DataSeeder` — creates default admin account on startup
- `UserService` — auth and user management
- `FavoriteService` — user favorites CRUD

**Controllers** (`controller/`): REST endpoints under `/api` — `AuthController` (`/api/auth`), `UniversityController` (`/api/universities`), `FavoriteController` (`/api/favorites`), `UserController` (`/api/user`), `AdminController` (`/api/admin`).

**DTOs** (`dto/`): `AuthRequest`, `AuthResponse`, `RegisterRequest`, `UniversityFilterRequest`, `PageResponse`.

### Key Patterns
- University lookup is by **slug**, not numeric ID
- University data is loaded into an **in-memory cache** (`UniversityCache`) rather than queried from DB on every request
- Frontend path alias `@/*` maps to the frontend root (configured in `tsconfig.json`)
- All API calls go through the single Axios instance in `lib/api.ts`
- Translations are a flat dictionary in `lib/i18n.ts` keyed by `[lang].[key]`
