# SkillSwap Backend API Documentation

API Base URL: `http://localhost:5000/api/v1`

All responses follow the standardized JSON response structure:
```json
{
  "success": true,
  "message": "Operation description",
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 52,
    "totalPages": 6
  }
}
```

Standard Error format:
```json
{
  "success": false,
  "message": "Validation Error or Error Description",
  "errors": [
    {
      "field": "email",
      "message": "Valid college or personal email address required"
    }
  ],
  "statusCode": 400
}
```

---

## 1. Authentication (`/api/v1/auth`)

### 1.1 Register Student
- **POST** `/auth/register`
- **Auth**: None (Public, Rate Limited)
- **Request Body**:
```json
{
  "name": "Kavitha R",
  "email": "kavitha.r@ceg.annauniv.edu",
  "password": "Password123!",
  "college": "College of Engineering, Guindy (CEG), Anna University",
  "department": "Computer Science and Engineering",
  "year": "3rd Year",
  "city": "Chennai",
  "bio": "Passionate about full-stack web development and React.",
  "preferredMode": "BOTH",
  "availability": "Weekends & Evenings",
  "skillsTeach": [
    { "name": "React.js", "level": "ADVANCED", "category": "Programming & Tech" }
  ],
  "skillsLearn": [
    { "name": "Python", "level": "BEGINNER", "category": "Programming & Tech" }
  ]
}
```
- **Response**: `201 Created`
- Sets `token` HTTP-only cookie and returns user object + token string.

### 1.2 Login
- **POST** `/auth/login`
- **Auth**: None (Public, Rate Limited)
- **Request Body**:
```json
{
  "email": "kavitha.r@ceg.annauniv.edu",
  "password": "Password123!"
}
```
- **Response**: `200 OK`
- Sets HTTP-only cookie `token` and returns student profile and token.

### 1.3 Get Current User Profile
- **GET** `/auth/me`
- **Auth**: Required (`Bearer <token>` or HTTP-only cookie)
- **Response**: `200 OK`

### 1.4 Update Current User Profile
- **PATCH** `/auth/me`
- **Auth**: Required
- **Request Body**:
```json
{
  "bio": "Updated bio text",
  "preferredMode": "ONLINE",
  "availability": "Flexible, Weekends"
}
```
- **Response**: `200 OK`

### 1.5 Logout
- **POST** `/auth/logout`
- **Auth**: None / Optional
- **Response**: `200 OK` (Clears auth cookie)

---

## 2. Student Discovery (`/api/v1/students`)

### 2.1 Search & Filter Students
- **GET** `/students`
- **Auth**: Optional (If authenticated, automatically excludes the current user from results)
- **Query Parameters**:
  - `search`: Filter by name, bio, college, or skill name
  - `city`: Filter by city (e.g. `Chennai`, `Coimbatore`, `Madurai`)
  - `college`: Filter by college name
  - `skill`: Filter students teaching this specific skill
  - `mode`: Filter by teaching mode (`ONLINE`, `OFFLINE`, `BOTH`)
  - `level`: Filter by skill level (`BEGINNER`, `INTERMEDIATE`, `ADVANCED`)
  - `page`: Page number (default: `1`)
  - `limit`: Items per page (default: `10`)
  - `sortBy`: `rating` | `completedSessions` | `name` | `createdAt`
  - `sortOrder`: `asc` | `desc` (default: `desc`)
- **Response**: `200 OK` with pagination metadata.

### 2.2 Get Student by ID
- **GET** `/students/:id`
- **Auth**: None (Public)
- **Response**: `200 OK` (Includes profile, teaching skills, learning skills, and verified reviews).

### 2.3 Add Skill to Profile
- **POST** `/students/me/skills`
- **Auth**: Required
- **Request Body**:
```json
{
  "type": "teach",
  "skillName": "Flutter",
  "level": "INTERMEDIATE",
  "category": "Mobile Development"
}
```
- **Response**: `201 Created`

### 2.4 Remove Skill from Profile
- **DELETE** `/students/me/skills/:type/:skillId`
- **Auth**: Required
- **Params**:
  - `type`: `teach` | `learn`
  - `skillId`: UUID of the skill entry
- **Response**: `200 OK`

---

## 3. Skills Directory (`/api/v1/skills`)

### 3.1 List All Skills
- **GET** `/skills`
- **Auth**: None (Public)
- **Query Parameters**:
  - `category`: Filter by category
  - `search`: Skill name substring
- **Response**: `200 OK` (Lists available skills with student teacher and learner counts).

---

## 4. Deterministic Reciprocal Matching (`/api/v1/matches`)

### 4.1 Get Reciprocal Matches
- **GET** `/matches`
- **Auth**: Required
- **Description**: Evaluates rule-based reciprocal matches for the logged-in student.
  - **Reciprocal Rule**: Student A teaches what Student B wants to learn **AND** Student B teaches what Student A wants to learn.
  - **Scoring**:
    - Reciprocal Skill Swap Base: `60 pts`
    - Compatible Teaching Mode (`BOTH` or identical): `+15 pts`
    - Proximity/Location (Same Campus `+15`, Same City `+15`, Online-supported `+10`): `+15 pts`
    - Overlapping Schedule / Availability: `+10 pts`
    - Clamped strictly between `0` and `100`.
- **Response**: `200 OK`
```json
{
  "success": true,
  "message": "Found 4 reciprocal skill swap matches",
  "data": [
    {
      "id": "match-user1-user2",
      "matchedStudent": {
        "id": "2f4c9354-1b15-4fa8-b2ef-38ca2c4811a2",
        "name": "Dinesh Kumar",
        "college": "College of Engineering, Guindy (CEG), Anna University",
        "city": "Chennai",
        "rating": 4.9,
        "preferredMode": "BOTH",
        "availability": "Flexible, Weekends"
      },
      "studentTeachesPeer": {
        "skill": "React.js",
        "level": "ADVANCED"
      },
      "peerTeachesStudent": {
        "skill": "Python",
        "level": "ADVANCED"
      },
      "compatibilityScore": 100,
      "breakdown": {
        "reciprocalSkills": 60,
        "modeMatch": 15,
        "locationMatch": 15,
        "availabilityMatch": 10
      },
      "reasons": [
        "Reciprocal match: You teach React.js (ADVANCED) and Dinesh Kumar teaches Python (ADVANCED).",
        "Compatible teaching mode preferences (BOTH & BOTH).",
        "Same campus: College of Engineering, Guindy (CEG), Anna University. Easy in-person coordination.",
        "Overlapping schedule availability."
      ]
    }
  ]
}
```

---

## 5. Learning Requests (`/api/v1/learning-requests`)

### 5.1 Send Learning Request
- **POST** `/learning-requests`
- **Auth**: Required
- **Request Body**:
```json
{
  "recipientId": "2f4c9354-1b15-4fa8-b2ef-38ca2c4811a2",
  "requestedSkill": "Python",
  "offeredSkill": "React.js",
  "message": "Hi, I saw your profile and would love to learn Python from you!",
  "preferredTime": "Saturday 4:00 PM",
  "preferredMode": "ONLINE"
}
```
- **Response**: `201 Created`

### 5.2 List Learning Requests
- **GET** `/learning-requests?type=all|sent|received`
- **Auth**: Required
- **Response**: `200 OK`

### 5.3 Accept Learning Request
- **PATCH** `/learning-requests/:id/accept`
- **Auth**: Required (Only recipient can accept)
- **Response**: `200 OK` (Automatically schedules confirmed learning session and creates notification).

### 5.4 Decline Learning Request
- **PATCH** `/learning-requests/:id/decline`
- **Auth**: Required
- **Response**: `200 OK`

### 5.5 Propose Alternate Time
- **PATCH** `/learning-requests/:id/propose-time`
- **Auth**: Required
- **Request Body**:
```json
{
  "proposedNewTime": "Sunday 5:30 PM"
}
```
- **Response**: `200 OK`

### 5.6 Cancel Request
- **PATCH** `/learning-requests/:id/cancel`
- **Auth**: Required (Only requester can cancel)
- **Response**: `200 OK`

---

## 6. Skill-Swap Requests (`/api/v1/swap-requests`)

### 6.1 Create Reciprocal Swap Request
- **POST** `/swap-requests`
- **Auth**: Required
- **Validation**: Enforces reciprocal skill validation before creation (requester must teach what recipient wants AND recipient must teach what requester wants).
- **Request Body**:
```json
{
  "recipientId": "2f4c9354-1b15-4fa8-b2ef-38ca2c4811a2",
  "offeredSkill": "React.js",
  "requestedSkill": "Python",
  "message": "Let's do a mutual 1-on-1 skill exchange session this weekend!",
  "preferredTime": "Sunday 11:00 AM",
  "preferredMode": "BOTH"
}
```
- **Response**: `201 Created`

### 6.2 List Swap Requests
- **GET** `/swap-requests?type=all|sent|received`
- **Auth**: Required
- **Response**: `200 OK`

### 6.3 Accept Swap Request
- **PATCH** `/swap-requests/:id/accept`
- **Auth**: Required (Recipient only)
- **Response**: `200 OK` (Automatically schedules confirmed session and notifies requester).

### 6.4 Decline Swap Request
- **PATCH** `/swap-requests/:id/decline`
- **Auth**: Required
- **Response**: `200 OK`

### 6.5 Cancel Swap Request
- **PATCH** `/swap-requests/:id/cancel`
- **Auth**: Required
- **Response**: `200 OK`

---

## 7. Sessions (`/api/v1/sessions`)

### 7.1 Schedule New Session
- **POST** `/sessions`
- **Auth**: Required
- **Request Body**:
```json
{
  "partnerId": "2f4c9354-1b15-4fa8-b2ef-38ca2c4811a2",
  "skill": "React.js",
  "date": "2026-10-25",
  "time": "18:00",
  "durationMinutes": 60,
  "mode": "ONLINE",
  "locationOrLink": "https://meet.google.com/xyz-abcd-efg"
}
```
- Note: `durationMinutes` strictly accepts `30`, `60`, or `90`.
- **Response**: `201 Created`

### 7.2 List User Sessions
- **GET** `/sessions?status=CONFIRMED|COMPLETED|CANCELLED`
- **Auth**: Required
- **Response**: `200 OK`

### 7.3 Get Session Details
- **GET** `/sessions/:id`
- **Auth**: Required (Must be a participant)
- **Response**: `200 OK`

### 7.4 Reschedule Session
- **PATCH** `/sessions/:id/reschedule`
- **Auth**: Required
- **Request Body**:
```json
{
  "date": "2026-10-26",
  "time": "19:00",
  "locationOrLink": "CEG Library Discussion Room 2"
}
```
- **Response**: `200 OK`

### 7.5 Cancel Session
- **PATCH** `/sessions/:id/cancel`
- **Auth**: Required
- **Response**: `200 OK`

### 7.6 Mark Session as Completed
- **PATCH** `/sessions/:id/complete`
- **Auth**: Required
- **Request Body** (optional rating during completion):
```json
{
  "rating": 5,
  "review": "Awesome session! Clear practical examples on state management."
}
```
- **Response**: `200 OK` (Updates completed sessions count and recalculates student average rating).

---

## 8. Reviews & Ratings (`/api/v1/reviews`)

### 8.1 Submit Review
- **POST** `/reviews`
- **Auth**: Required
- **Requirements**:
  - Session must be `COMPLETED`.
  - Submitter must be a participant.
  - Prevents duplicate reviews for the same session.
  - Automatically recalculates recipient's average rating.
- **Request Body**:
```json
{
  "sessionId": "b0f7e112-9c3a-4a61-912a-4318c54de123",
  "rating": 5,
  "review": "Very patient mentor, helped me understand recursion in Python."
}
```
- **Response**: `201 Created`

### 8.2 Get Reviews for Student
- **GET** `/reviews/student/:studentId?page=1&limit=10`
- **Auth**: None (Public)
- **Response**: `200 OK`

---

## 9. Notifications (`/api/v1/notifications`)

### 9.1 List User Notifications
- **GET** `/notifications`
- **Auth**: Required
- **Response**: `200 OK` (Returns notification list and unread count).

### 9.2 Mark Notification as Read
- **PATCH** `/notifications/:id/read`
- **Auth**: Required
- **Response**: `200 OK`

### 9.3 Mark All as Read
- **PATCH** `/notifications/read-all`
- **Auth**: Required
- **Response**: `200 OK`

---

## 10. Admin (`/api/v1/admin`)

### 10.1 Platform Statistics
- **GET** `/admin/stats`
- **Auth**: Required (Role `ADMIN` only)
- **Response**: `200 OK`
```json
{
  "success": true,
  "message": "Admin platform statistics retrieved",
  "data": {
    "overview": {
      "totalStudents": 52,
      "verifiedStudents": 48,
      "totalSkills": 25,
      "totalSessions": 42,
      "completedSessions": 34,
      "pendingRequests": 8,
      "totalReviews": 31
    },
    "topColleges": [
      { "college": "College of Engineering, Guindy (CEG), Anna University", "_count": { "id": 8 } },
      { "college": "PSG College of Technology, Coimbatore", "_count": { "id": 7 } }
    ]
  }
}
```

### 10.2 Verify / Unverify Student
- **PATCH** `/admin/students/:id/verify`
- **Auth**: Required (`ADMIN` only)
- **Request Body**:
```json
{
  "verified": true
}
```
- **Response**: `200 OK`
