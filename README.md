# KNMS Class Observation Portal

A classroom observation system with 32 parameters, department-level data isolation and teacher self-reflection, with AI-written observation reports.

**Live:** https://knms-class-observation.vercel.app/ · **Case study:** https://darshni-portfolio.pages.dev/ · Part of a connected set of four school tools

## The problem
Observations were filled on paper or Excel and then filed away. There was no history, no trend across terms and no way to compare an observer's view with the teacher's own self-assessment.

## What it does
- Digitises the school's observation form: 32 parameters across six categories (Environment, Norms, Children, Teacher's Role, Writing/Workbook, Teacher's Record)
- Admins create classes, assign teachers and record observations with level selectors (1-3) and remarks
- Generates a narrative report per observation: one paragraph per category plus summary, strengths and recommendations
- Teachers see published observations privately, track scores over time and record self-observations
- Admins compare external observations against self-assessments side by side
- Draft and publish workflow, Excel export matching the school's template, Word export with bulk ZIP download

## Key decisions
- **Class-centric data model.** Observations were first tied to teachers, but co-teachers share a class, so everything moved to `classId`.
- **Department isolation in Firestore security rules**, not only in the frontend.
- **Groq with Llama 3.3 70B** on a free tier, with structured JSON output for reliable parsing.

## Tech
React, Vite, Firebase (Firestore, Auth), Groq (Llama 3.3 70B), xlsx, docx, Vercel

## Run locally
```bash
git clone https://github.com/Darshni06/Class-observation
cd Class-observation
npm install
cp .env.example .env   # add your own Firebase and Groq keys
npm run dev
```

## Status and limitations
In use at the school. Built over about 5 weeks of iterative sprints.

## Related tools
[Progress Tracker](https://github.com/Darshni06/kamala-niketan) · [Materials Stock Tracker](https://github.com/Darshni06/knms-stock) · [School Hub](https://github.com/Darshni06/kn-landing-page)
