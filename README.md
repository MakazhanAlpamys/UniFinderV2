# UniFinder V2

Full-stack university search and discovery platform. Search, filter, compare, and save 6 000+ US universities.

![Java](https://img.shields.io/badge/Java-21-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0-green)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue)

## Features

- **University Search** — full-text search with filters by state, type, tuition, acceptance rate, SAT score
- **Interactive Map** — Leaflet-based map of all universities with clustering
- **Cost Calculator** — estimate real cost of education with grants/scholarships
- **Smart Recommendations** — personalized university suggestions based on your profile
- **Favorites & Comparison** — save universities, compare side-by-side with charts (Recharts)
- **Hackathons** — discover upcoming student hackathons via Hack Club API
- **Admin Panel** — statistics, user management (roles, deletion), analytics monitoring with charts
- **Multilingual** — English, Russian, Kazakh (i18n)
- **JWT Authentication** — secure login/register with role-based access (USER / ADMIN)

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4, Recharts, Leaflet |
| Backend | Spring Boot 4, Java 21, Spring Security, JWT (JJWT) |
| Database | PostgreSQL |
| Build | Maven (backend), npm (frontend) |

## Quick Start

### Prerequisites

- Java 21+
- Node.js 18+
- PostgreSQL with a database named `Unifinder`

### Backend

```bash
cd backend
./mvnw spring-boot:run
```

Runs on `http://localhost:8080`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on `http://localhost:3000`

### Default Admin Account

On first startup, a default admin is created:

- **Email:** `admin@unifinder.com`
- **Password:** `admin123`

## Project Structure

```
unifinderv2/
├── backend/                 # Spring Boot API
│   └── src/main/java/com/unifinder/demo/
│       ├── config/          # Security, JWT, CORS
│       ├── controller/      # REST endpoints
│       ├── dto/             # Request/response objects
│       ├── entity/          # JPA entities
│       ├── repository/      # Data access
│       └── service/         # Business logic
├── frontend/                # Next.js App
│   ├── app/                 # Pages (App Router)
│   │   ├── admin/           # Admin panel
│   │   ├── calculator/      # Cost calculator
│   │   ├── hackathons/      # Student hackathons
│   │   ├── map/             # University map
│   │   ├── recommend/       # Recommendations
│   │   ├── search/          # Search with filters
│   │   └── universities/    # University detail [slug]
│   ├── components/          # Shared UI components
│   ├── contexts/            # Auth, Language contexts
│   └── lib/                 # API client, i18n translations
└── CLAUDE.md                # AI assistant guidance
```

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | — | Login |
| POST | `/api/auth/register` | — | Register |
| GET | `/api/universities` | — | Search/filter universities |
| GET | `/api/universities/{slug}` | — | University details |
| GET/POST/DELETE | `/api/favorites` | User | Manage favorites |
| GET | `/api/user/me` | User | Current user info |
| GET | `/api/admin/stats` | Admin | Platform statistics |
| GET | `/api/admin/users` | Admin | List all users |
| DELETE | `/api/admin/users/{id}` | Admin | Delete user |
| PUT | `/api/admin/users/{id}/role` | Admin | Change user role |
| GET | `/api/admin/analytics` | Admin | Analytics data |

cd backend && ./mvnw test          # Backend тесты
cd frontend && npm test            # Frontend тесты
docker compose up --build          # Запуск в Docker



