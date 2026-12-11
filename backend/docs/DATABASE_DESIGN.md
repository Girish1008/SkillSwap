# SkillSwap — Normalized PostgreSQL Database Architecture

Comprehensive database design and specification for **SkillSwap**, a peer-to-peer student skill exchange platform built for college students across Tamil Nadu.

---

## 1. Architecture Overview & Normalization Decisions

The database is built on **PostgreSQL 14+** using **Prisma ORM**, adhering to **Third Normal Form (3NF)**:

1. **Separation of Authentication & Profile**:
   - `users` stores sensitive security credentials (`email`, `password_hash`, `role`, `email_verified`).
   - `student_profiles` stores academic and domain-specific profile metadata (`college_id`, `department`, `year_of_study`, `city`, `avatar_url`, `bio`, `is_verified`).
2. **Master Entities for Referential Consistency**:
   - `colleges`: Master directory for Tamil Nadu institutions with admin approval status and email domain verification (`@ceg.annauniv.edu`, `@ssn.edu.in`, etc.).
   - `skills`: Master directory of reusable skills categorized across Tech, Data Science/AI, Design, Academics, and Business.
3. **Normalized Junctions for Multi-Skill Support**:
   - `student_skills`: Unifies teaching and learning entries with proficiency levels (`BEGINNER`, `INTERMEDIATE`, `ADVANCED`), teaching modes (`ONLINE`, `OFFLINE`, `BOTH`), and location preferences.
   - Unique constraint `(student_id, skill_id, skill_type)` eliminates duplicate declarations.
4. **First-Class Recurring Availability**:
   - `student_availabilities`: Normalizes weekly recurring availability slots (`day_of_week`, `start_time`, `end_time`, `time_zone`) for accurate schedule intersection.
5. **Distinct Request Lifecycles**:
   - `learning_requests`: 1-way mentorship inquiries (`requester` requests skill from `teacher`).
   - `swap_requests`: Strict 2-way reciprocal trade (`requester_teaches_skill_id` ⇄ `recipient_teaches_skill_id`).
6. **Unified Session Execution & History**:
   - `sessions`: Links either to a `learning_request` or `swap_request` (mutually exclusive with referential integrity). Tracks date, time, duration, meeting link, and completion status.
7. **Trust, Safety & Moderation**:
   - `reviews`: Single review per user per completed session with rating `1..5`.
   - `user_reports` & `user_blocks`: Platform moderation and peer safety.

---

## 2. Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    users ||--o| student_profiles : "1:1 profile"
    colleges ||--o{ student_profiles : "has enrolled"
    
    student_profiles ||--o{ student_skills : "declares"
    skills ||--o{ student_skills : "referenced by"
    
    student_profiles ||--o{ student_availabilities : "has recurring slots"

    users ||--o{ learning_requests : "sends / receives"
    skills ||--o{ learning_requests : "subject of"

    users ||--o{ swap_requests : "initiates / receives"
    skills ||--o{ swap_requests : "skills exchanged"

    users ||--o{ sessions : "teaches / learns"
    skills ||--o{ sessions : "conducts"
    learning_requests ||--o{ sessions : "originates from"
    swap_requests ||--o{ sessions : "originates from"

    sessions ||--o{ reviews : "rated in"
    users ||--o{ reviews : "reviewer / reviewee"

    users ||--o{ notifications : "receives"
    users ||--o{ user_reports : "files / reported"
    users ||--o{ user_blocks : "blocker / blocked"

    users {
        uuid id PK
        string name
        string email UK
        string password_hash
        enum role
        boolean email_verified
        timestamp created_at
        timestamp updated_at
    }

    student_profiles {
        uuid user_id PK,FK
        uuid college_id FK
        string department
        string year_of_study
        string city
        string bio
        string avatar_url
        string preferred_location
        boolean is_verified
        timestamp created_at
        timestamp updated_at
    }

    colleges {
        uuid id PK
        string name UK
        string city
        string email_domain
        boolean is_approved
        timestamp created_at
    }

    skills {
        uuid id PK
        string name UK
        string category
        string description
        boolean is_active
        timestamp created_at
    }

    student_skills {
        uuid id PK
        uuid student_id FK
        uuid skill_id FK
        enum skill_type
        enum proficiency_level
        enum teaching_mode
        string preferred_location
        string availability
        timestamp created_at
    }

    student_availabilities {
        uuid id PK
        uuid student_id FK
        enum day_of_week
        string start_time
        string end_time
        string time_zone
        timestamp created_at
    }

    learning_requests {
        uuid id PK
        uuid requester_id FK
        uuid teacher_id FK
        uuid skill_id FK
        string message
        enum preferred_mode
        timestamp preferred_start_at
        enum status
        timestamp created_at
        timestamp updated_at
    }

    swap_requests {
        uuid id PK
        uuid requester_id FK
        uuid recipient_id FK
        uuid requester_teaches_skill_id FK
        uuid requester_learns_skill_id FK
        uuid recipient_teaches_skill_id FK
        uuid recipient_learns_skill_id FK
        string message
        enum preferred_mode
        enum status
        timestamp created_at
        timestamp updated_at
    }

    sessions {
        uuid id PK
        uuid learning_request_id FK
        uuid swap_request_id FK
        uuid teacher_id FK
        uuid learner_id FK
        uuid skill_id FK
        timestamp scheduled_start_at
        integer duration_minutes
        enum mode
        string meeting_url
        string meeting_location
        enum status
        timestamp created_at
        timestamp updated_at
    }

    reviews {
        uuid id PK
        uuid session_id FK
        uuid reviewer_id FK
        uuid reviewee_id FK
        integer rating
        string comment
        timestamp created_at
    }

    notifications {
        uuid id PK
        uuid user_id FK
        string type
        string title
        string message
        string related_entity_type
        string related_entity_id
        boolean is_read
        timestamp created_at
    }

    user_reports {
        uuid id PK
        uuid reporter_id FK
        uuid reported_id FK
        string reason
        string details
        enum status
        timestamp created_at
        timestamp updated_at
    }

    user_blocks {
        uuid id PK
        uuid blocker_id FK
        uuid blocked_id FK
        timestamp created_at
    }
```

---

## 3. Database Indexes & Constraint Matrix

| Table | Index / Constraint | Columns | Purpose |
| :--- | :--- | :--- | :--- |
| `users` | `PRIMARY KEY` | `id` | UUID primary identity |
| `users` | `UNIQUE` | `email` | Unique login credential |
| `users` | `INDEX` | `role` | Admin vs Student authorization queries |
| `student_profiles` | `PRIMARY KEY` | `user_id` | 1:1 foreign key relation to `users(id)` |
| `student_profiles` | `INDEX` | `college_id` | Fast filtering of students by institution |
| `student_profiles` | `INDEX` | `city` | In-person / local discovery |
| `student_profiles` | `INDEX` | `is_verified` | Campus-verified badge filtering |
| `colleges` | `PRIMARY KEY` | `id` | Unique college ID |
| `colleges` | `UNIQUE` | `name` | Prevent duplicate college registration |
| `colleges` | `INDEX` | `city`, `is_approved` | College discovery & administrative approval |
| `skills` | `PRIMARY KEY` | `id` | Unique skill ID |
| `skills` | `UNIQUE` | `name` | Prevent duplicate master skill names |
| `skills` | `INDEX` | `category`, `is_active` | Category search & autocomplete directory |
| `student_skills` | `PRIMARY KEY` | `id` | Junction row ID |
| `student_skills` | `UNIQUE` | `(student_id, skill_id, skill_type)` | Prevents duplicate teach or learn skill declarations |
| `student_skills` | `INDEX` | `student_id`, `skill_id`, `skill_type` | High-frequency reciprocal matching join queries |
| `student_availabilities` | `INDEX` | `student_id`, `day_of_week` | Availability overlap search |
| `learning_requests` | `INDEX` | `requester_id`, `teacher_id`, `skill_id`, `status` | Request dashboard pagination & status transitions |
| `swap_requests` | `INDEX` | `requester_id`, `recipient_id`, `status` | Reciprocal exchange tracking |
| `sessions` | `INDEX` | `teacher_id`, `learner_id`, `scheduled_start_at`, `status` | Calendar queries, conflict detection, reminders |
| `reviews` | `UNIQUE` | `(session_id, reviewer_id)` | Prevents duplicate reviews for the same session |
| `reviews` | `INDEX` | `reviewee_id` | Aggregating student average rating score |
| `notifications` | `INDEX` | `(user_id, is_read)`, `created_at` | Rapid unread badge counts & inbox feed |
| `user_blocks` | `UNIQUE` | `(blocker_id, blocked_id)` | Prevents duplicate blocking records |
| `user_reports` | `INDEX` | `reported_id`, `status` | Moderation queue retrieval |

---

## 4. High-Performance SQL Queries for Reciprocal Matching

### Query A: Deterministic Two-Way Reciprocal Matching (SQL)
Finds all students who teach what Student `$1` wants to learn, AND want to learn what Student `$1` can teach:

```sql
SELECT
    peer.user_id AS peer_student_id,
    u.name AS peer_name,
    c.name AS peer_college,
    peer.city AS peer_city,
    peer_teaches.name AS offered_skill,
    peer_learns.name AS requested_skill,
    peer_skill_teach.proficiency_level AS peer_proficiency,
    peer_skill_teach.teaching_mode AS peer_teaching_mode
FROM student_skills my_learn
-- Join peer teaching this exact skill
INNER JOIN student_skills peer_skill_teach 
    ON peer_skill_teach.skill_id = my_learn.skill_id 
    AND peer_skill_teach.skill_type = 'TEACH'
-- Join peer's profile, college, and user account
INNER JOIN student_profiles peer 
    ON peer.user_id = peer_skill_teach.student_id
INNER JOIN users u 
    ON u.id = peer.user_id
INNER JOIN colleges c 
    ON c.id = peer.college_id
-- Join peer's learning interests
INNER JOIN student_skills peer_skill_learn 
    ON peer_skill_learn.student_id = peer.user_id 
    AND peer_skill_learn.skill_type = 'LEARN'
-- Match with what Student $1 teaches
INNER JOIN student_skills my_teach 
    ON my_teach.student_id = my_learn.student_id 
    AND my_teach.skill_type = 'TEACH' 
    AND my_teach.skill_id = peer_skill_learn.skill_id
-- Join skill metadata
INNER JOIN skills peer_teaches ON peer_teaches.id = peer_skill_teach.skill_id
INNER JOIN skills peer_learns  ON peer_learns.id  = peer_skill_learn.skill_id
-- Exclude self and blocked students
WHERE my_learn.student_id = $1
  AND my_learn.skill_type = 'LEARN'
  AND peer.user_id != $1
  AND NOT EXISTS (
      SELECT 1 FROM user_blocks 
      WHERE (blocker_id = $1 AND blocked_id = peer.user_id)
         OR (blocker_id = peer.user_id AND blocked_id = $1)
  )
ORDER BY (peer.city = (SELECT city FROM student_profiles WHERE user_id = $1)) DESC;
```

### Query B: Availability Slot Intersection Query (SQL)
Finds shared weekly time slots between Student `$1` and Candidate Student `$2`:

```sql
SELECT 
    a1.day_of_week,
    GREATEST(a1.start_time, a2.start_time) AS overlapping_start_time,
    LEAST(a1.end_time, a2.end_time)        AS overlapping_end_time,
    a1.time_zone
FROM student_availabilities a1
INNER JOIN student_availabilities a2 
    ON a1.day_of_week = a2.day_of_week
WHERE a1.student_id = $1
  AND a2.student_id = $2
  AND a1.start_time < a2.end_time
  AND a1.end_time > a2.start_time;
```

---

## 5. Setup & Migration Guide

### 1. Configure PostgreSQL Environment Variables
Set the PostgreSQL connection string in `backend/.env`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/skillswap?schema=public"
```

### 2. Apply Migration
To create the database schema in PostgreSQL:
```bash
cd backend
npx prisma migrate dev --name init_normalized_schema
```
Or apply the SQL migration directly:
```bash
psql -U postgres -d skillswap -f prisma/migrations/20261013140000_init_normalized_schema/migration.sql
```

### 3. Generate Prisma Client
```bash
cd backend
npx prisma generate
```

### 4. Execute the Seed Script
Populates 10 colleges, 29 skills, 55+ students with profiles, reciprocal swaps, upcoming and past sessions, reviews, and notifications:
```bash
cd backend
npm run prisma:seed
```

### 5. Demo Credentials
- **Student Demo**: `arun.k@ceg.annauniv.edu` / `password123`
- **Admin Demo**: `admin@skillswap.edu` / `AdminSecurePass2026!`
