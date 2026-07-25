# LMSDoors — Personalized AI Learning Platform

> **"Every student should feel that LMSDoors was built specifically for them."**

LMSDoors is a personalized AI-first learning platform built for competitive exam preparation (JEE, NEET, SAT, AP) and international admission guidance (DASA, CIWG, NRI Quota).

---

## 🌟 Key Features

- **Personalized Student Onboarding Profile**: Captures target exam, rank/score, weak subjects, learning style, and country.
- **Dynamic AI-Driven Dashboard**: Adapts to exam dates, subject weaknesses, and continuous study analytics.
- **Interactive Notes Reader**: 3-column layout featuring inline AI Tutor doubt solving.
- **Active Recall & Spaced Repetition**: Flashcards deck with memory rating system & automated Revision Queue.
- **Practice & Assessment Hub**: Question Bank, Previous Year Questions (PYQs), Full-Length Mock Tests, and high-intensity Boss Challenges.
- **Mistake Notebook**: Automatic tracking and categorization of incorrect answers for targeted revision.
- **Analytics & Gamification**: Experience Points (XP), levels, achievement badges, streak tracking, and Study Wrapped recap.
- **DASA & CIWG Quota Hub**: Specialized admission guides, seat matrix analysis, and document checklists for NRI students.

---

## 🚀 Getting Started

### Local Setup (No Dependencies Required)

LMSDoors is built with pure Vanilla JavaScript (ES Modules), HTML5, and CSS3.

1. Clone or download this repository.
2. Open a terminal in the project directory.
3. Serve the directory using any static file server:

#### Using PowerShell / Python:
```powershell
# Run the local server script:
.\serve.ps1

# Or run Python's built-in HTTP server:
python -m http.server 8080
```

4. Open your browser and navigate to:
```
http://localhost:8080/
```

---

## 📁 Project Structure

```
lmsdoors/
├── index.html                           # Single Page App shell
├── serve.ps1                            # Local server runner
├── README.md                            # Documentation
├── lmsdoors_user_journey_blueprint.md   # Complete Product Blueprint
├── product_experience_walkthrough.md    # Product Feature Teardown
└── src/
    ├── main.js                          # SPA Entrypoint & Routing initialization
    ├── router.js                        # Hash-based SPA Router with Error Boundaries
    ├── gamification.js                  # Central State Engine (XP, Streak, Storage)
    ├── celebrations.js                  # Particle FX & Sound Effects
    ├── data/                            # Static Mock Data (Exams, Colleges, Cutoffs)
    ├── services/                        # Business Logic & Mission Engines
    ├── styles/                          # Vanilla CSS Design System
    └── pages/                           # 25+ Page Modules (Home, Dashboard, DASA, etc.)
```

---

## 📄 Documentation

- [Product Experience Walkthrough](product_experience_walkthrough.md): Comprehensive feature teardown and PM evaluation.
- [User Journey Blueprint](lmsdoors_user_journey_blueprint.md): 10-phase chronological user journey map from discovery to college admission.

---

## 📜 License

MIT License. Designed and developed for LMSDoors.
