# Exim Alert - Online Exam Portal

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Home/landing page with hero section, course info, notices
- User authentication (register/login)
- Dashboard for logged-in users (current courses, upcoming exams, recent scores)
- Courses section listing available courses (Customs Brokers Licensing, Diploma in Customs Clearance, F Card/G Card coaching)
- Mock Tests & Quizzes section with question sets per topic
- Notices & Announcements board
- Exam Schedules section
- Admin functionality to manage notices, questions, courses, and view student results
- Profile page for users

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan

### Backend (Motoko)
- User profiles with name, email, role (student/admin)
- Courses: id, title, description, topics list, schedule info
- Notices: id, title, body, date
- Questions: id, courseId, topic, text, options (4), correctAnswer, explanation
- Mock Test Sessions: userId, courseId, answers, score, completedAt
- Exam Schedules: id, title, date, description
- CRUD for admin: notices, questions, courses
- Student APIs: submit test, get results history

### Frontend
- Mobile-first responsive design
- Bottom navigation bar for mobile (Home, Courses, Tests, Notices, Profile)
- Nav: deep navy #123E7A + teal #16A39A CTAs
- Hero with value prop and register CTA
- Dashboard after login
- Course detail page
- Mock test flow (questions one by one, timer, submit, results)
- Notices list
- Exam schedules calendar-style list
