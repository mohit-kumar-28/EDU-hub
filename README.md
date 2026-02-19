# CSE Hub – B.Tech CSE Learning Platform

This workspace contains a full-stack web app for B.Tech Computer Science students.  
The platform centralizes subjects, DSA practice, chatbot assistant, and YouTube learning resources.

## Structure

- `frontend` – Next.js 14 + TypeScript + Tailwind CSS, App Router, dark/light mode.
- `backend` – Node.js + Express + TypeScript + MongoDB (Mongoose).

## Getting started

1. Install dependencies:
   - In `frontend`: `npm install`
   - In `backend`: `npm install`

2. Configure environment:
   - In `backend`, create a `.env` file:
     - `MONGO_URI=mongodb://localhost:27017/csehub`
     - `JWT_SECRET=super-secret-change-me`
     - `OPENAI_API_KEY=sk-...` (optional, for chatbot)

3. Run development servers:
   - In `backend`: `npm run dev` (API on `http://localhost:4000`)
   - In `frontend`: `npm run dev` (Next app on `http://localhost:3000`)

Frontend will later be wired to call the backend API for auth, subjects, DSA problems, chatbot, and admin features.

