# SkillSwap — Backend API

Backend service for **SkillSwap**, a peer-to-peer student skill exchange platform built specifically for college students across Tamil Nadu.

## 🚀 Tech Stack
- **Runtime & Language**: Node.js, Express.js, TypeScript
- **Database & ORM**: PostgreSQL, Prisma ORM
- **Authentication**: JWT (JSON Web Tokens) with secure HTTP-only cookies and Bearer fallback
- **Validation**: Zod schema validation
- **Password Security**: bcryptjs (10 salt rounds)
- **Rate Limiting**: express-rate-limit
- **Testing**: Jest, ts-jest, Supertest

---

## 📁 Project Architecture & Folder Structure

```
backend/
├── prisma/
│   ├── schema.prisma        # PostgreSQL database models, enums & relations
│   └── seed.ts              # Seed script with 50+ students across 10 TN colleges
├── src/
│   ├── config/              # Environment variables and Prisma client singleton
│   ├── constants/           # Master Tamil Nadu colleges and skill directory
│   ├── middlewares/         # Auth, Role authorization, Zod validator, Rate limiter, Error handler
│   ├── modules/
│   │   ├── admin/           # Platform stats, student verification
│   │   ├── auth/            # Register, login, session, current user profile
│   │   ├── learningRequests/# Direct mentorship request lifecycle
│   │   ├── matches/         # Deterministic reciprocal matching engine
│   │   ├── notifications/   # In-app notifications
│   │   ├── reviews/         # 1-5 star ratings, feedback, rolling average calculation
│   │   ├── sessions/        # Scheduling (30/60/90m), reschedule, complete, cancel
│   │   ├── skills/          # Skills directory and category search
│   │   ├── students/        # Student discovery, filtering, pagination, skills CRUD
│   │   └── swapRequests/    # Reciprocal swap request lifecycle
│   ├── utils/               # Standard ApiResponse, ApiError, JWT helpers, Password helpers
│   ├── app.ts               # Express application initialization & middleware pipeline
│   └── server.ts            # Server bootstrap & graceful shutdown
├── tests/
│   ├── auth.test.ts         # Authentication & password security tests
│   ├── matching.test.ts     # Deterministic reciprocal matching tests
│   ├── requests.test.ts     # Learning & swap request validation tests
│   └── sessions.test.ts     # Session duration & review constraints tests
├── docs/
│   └── API_DOCUMENTATION.md # Detailed REST API documentation
├── .env.example             # Template environment variables
├── jest.config.cjs          # Jest test configuration
├── package.json             # Scripts and dependencies
└── tsconfig.json            # TypeScript configuration
```

---

## ⚙️ Prerequisites
1. **Node.js**: Version 18.x, 20.x, or 22.x+
2. **PostgreSQL**: PostgreSQL 14+ instance running locally or hosted (e.g., Supabase, Neon, Railway, Docker)

---

## 🛠️ Getting Started

### 1. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Ensure the following variables are set in `.env`:
```env
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/skillswap?schema=public"
JWT_SECRET="your-super-secure-jwt-secret-key-at-least-32-chars-long"
JWT_EXPIRES_IN="7d"
COOKIE_SECRET="your-secure-cookie-secret-key"
CLIENT_URL="http://localhost:5173"
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Generate Prisma Client
```bash
npx prisma generate
```

### 4. Push Database Schema or Run Migrations
To sync the schema with your PostgreSQL database:
```bash
npx prisma db push
```
Or for migration tracking:
```bash
npx prisma migrate dev --name init
```

### 5. Seed Database (50+ Students across Tamil Nadu)
The seed script populates 50+ students across 10 top engineering colleges in Tamil Nadu, master skills, learning requests, swap requests, confirmed sessions, and verified reviews:
```bash
npm run prisma:seed
```

---

## 🔑 Demo Seed Accounts

| Role | Email | Password | College / City |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@skillswap.tn` | `Admin@12345` | Platform Admin |
| **Demo Student** | `arun.k@ceg.annauniv.edu` | `Student@123` | CEG Anna University, Chennai |
| **Student** | `kavitha.r@ceg.annauniv.edu` | `Student@123` | CEG Anna University, Chennai |
| **Student** | `dinesh.m@psgtech.edu` | `Student@123` | PSG College of Tech, Coimbatore |
| **Student** | `sri.lakshmi@tce.edu` | `Student@123` | Thiagarajar College, Madurai |
| **Student** | `harish.v@nitt.edu` | `Student@123` | NIT Tiruchirappalli |
| **Student** | `ananya.s@ssn.edu.in` | `Student@123` | SSN College of Engg, Chennai |

*All 50+ seeded students share the default password:* `Student@123`

---

## 🏃 Running the Server

### Development Mode (with hot-reload via `tsx`):
```bash
npm run dev
```
Server starts on `http://localhost:5000`.

### Production Build & Run:
```bash
npm run build
npm start
```

---

## 🧪 Automated Testing
Run the automated test suite covering deterministic matching, authentication security, request workflows, and session scheduling:
```bash
npm test
```

Test coverage includes:
- **`tests/matching.test.ts`**: Rule-based reciprocal matching, transparent score breakdown [0, 100], strictly excluding non-reciprocal pairs.
- **`tests/auth.test.ts`**: Bcrypt hashing, JWT token signature and verification, Zod input validation schemas.
- **`tests/requests.test.ts`**: Direct learning and reciprocal swap request validation.
- **`tests/sessions.test.ts`**: Enforcing 30/60/90-minute session durations, review rating ranges (1-5), and rolling average calculations.

---

## 🎯 Deterministic Reciprocal Matching Engine
Unlike black-box AI algorithms, SkillSwap uses a **transparent, rule-based reciprocal matching engine**:

1. **Reciprocal Requirement (Prerequisite)**:
   - Student A teaches a skill Student B wants to learn **AND**
   - Student B teaches a skill Student A wants to learn.
   - Non-reciprocal pairs receive a score of `0` and are strictly excluded.
2. **Score Composition (Max 100 points)**:
   - Mutual Reciprocal Skill Swap: `60 pts`
   - Preferred Mode Match (`BOTH` or identical): `+15 pts`
   - Campus / Proximity Match (Same College `+15`, Same City `+15`, Online-supported `+10`): `+15 pts`
   - Schedule Availability Overlap: `+10 pts`
3. **Response Transparency**:
   - Each match provides human-readable reasons explaining why the two students are compatible and displays the exact score breakdown.

---

## 🔌 Connecting with the React Frontend
The existing frontend (in the root directory) connects directly to this backend:

1. In the root directory, create or check `.env`:
```env
VITE_API_URL=http://localhost:5000/api/v1
```
2. The backend is configured with CORS to accept credentials and requests from `http://localhost:5173`.
3. All authentication cookies (`token`) are set with `SameSite: 'lax'`, `httpOnly: true`, and `secure: false` (in development) for seamless cross-port local development.

---

## 📖 API Documentation
For detailed request/response schemas and endpoints, view [API_DOCUMENTATION.md](./docs/API_DOCUMENTATION.md).
