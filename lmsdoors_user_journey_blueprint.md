# The Complete LMSDoors User Journey Blueprint

Welcome to the definitive user journey of LMSDoors. This document traces the exact chronological path of a student—from a stressed Google search to the triumphant day they secure their dream college admission.

---

## PHASE 1 — DISCOVERY

**1. Student searches on Google:**
A 11th-grade NRI student in Dubai feels overwhelmed. They type: *"Best online coaching for JEE Main DASA quota"* or *"How to prepare for NEET from UAE"*.

**2. Lands on LMSDoors Home Page:**
They click the search result and land on `#/`.

**3. What does the student see first?**
A stunning, premium hero section. The headline reads: **"One Platform for Exams, Admissions & Learning."** The background features subtle, high-end micro-animations (glowing blobs). It doesn’t feel like a boring textbook; it feels like a modern SaaS app.

**4. Which sections does the student scroll through?**
- **Hero & Search:** The immediate value prop and a quick search bar.
- **Popular Exams Grid:** Clean, colorful cards for JEE, NEET, SAT, AP.
- **Admissions Section:** Specialized cards for DASA, CIWG, and NRI Quotas.
- **Study Resources:** Visuals of Notes, Flashcards, and Mock Tests.
- **Social Proof:** Top Colleges carousel and student success stories.

**5. What information builds trust?**
The specific mention of "DASA/CIWG" instantly builds trust for this NRI student. The real student testimonials (complete with Exam and Rank) and the clean, bug-free UI convey authority and premium quality.

**6. What CTA does the student click?**
They click the prominent primary button: **"Start Learning"**.

**7. What happens after clicking?**
The system initiates the signup routing, transitioning them to the Authentication Phase.

---

## PHASE 2 — SIGN UP

**Registration & Login:**
The student lands on the Auth modal/page. It offers a clean split: 'Create Account' or 'Log In'.

**Email Verification:**
The student enters their email. The system sends a 6-digit OTP. The student enters the OTP, verifying their identity and securing their account.

**Google Login:**
Alternatively, they click "Continue with Google". OAuth authenticates them in one click, bypassing email verification.

**First Welcome Screen:**
Upon successful auth, the screen flashes a celebratory "Account Created!" animation. The backend initializes an empty `state` object for the user in the database.

**What happens after each step?**
The backend mints a session token. The frontend stores it. Crucially, the router checks the user's `state.onboarding.completed` flag. Because it is `false`, the router instantly triggers Phase 3.

---

## PHASE 3 — AI ONBOARDING

The screen blurs. A beautiful, un-dismissible modal appears: **"Welcome to LMSDoors! Let's personalize your AI journey."**

**Explain every onboarding question & why it is asked:**

1. **Target Exam (e.g., JEE Main & Advanced)**
   - *Why?* To filter the entire platform. A JEE student doesn't need NEET Biology.
   - *Change:* The syllabus, mock tests, and daily missions are instantly locked to JEE.

2. **Target Rank / Score (e.g., Under 500)**
   - *Why?* To set the baseline intensity for the AI Planner and Mentor.
   - *Change:* A "Top 100" goal triggers harder, advanced-level questions in the Revision Queue compared to a "Qualify" goal.

3. **Weakest Subject (e.g., Physics)**
   - *Why?* To prioritize gap-filling.
   - *Change:* Physics will now appear more frequently in the "Continue Learning" widget and Daily Missions.

4. **Learning Style (Notes & Text vs. MCQs & Practice)**
   - *Why?* To tailor the UI layout preference.
   - *Change:* If "Notes", the dashboard highlights reading materials. If "MCQs", the dashboard pushes the Question Bank to the top.

**How does every answer change the platform?**
These inputs form the core of the `state.onboarding` object. This object acts as a global filter. The AI Mentor adopts a tone suitable for their goal (e.g., intense and focused for a Top 100 rank). 

**After onboarding, explain exactly how the dashboard changes:**
The student clicks "Build My AI Journey ✨". The modal fades out. The app reloads.
The previously generic shell transforms. The "Exam Countdown" at the top right now specifically says "JEE Main: 215 Days Remaining". The dashboard widgets populate exclusively with Physics, Chemistry, and Math data.

---

## PHASE 4 — FIRST LOGIN

**The student reaches the dashboard.**

**What appears first?**
A customized welcome banner: *"Welcome aboard, Rahul! 👋"* alongside today's date. Below it, an empty stats row (0h studied, 0 mocks), waiting to be filled.

**Where does the student's eye go?**
Directly to the **AI Buddy Message** in the center. It says: *"Let's start your journey to IIT! Since Physics is your focus area, I recommend starting with Kinematics today."*

**What should they click first?**
Their eye is drawn to the pulsing **"Today's Mission"** widget. The first mission is easy: *"Complete your first Notes Chapter"*.

**How does AI guide them?**
The AI doesn't give them a textbook; it gives them a single, clickable button next to the mission: "Start Kinematics". 

**How do they start studying?**
They click the button. The SPA router instantly swaps the dashboard for the Notes Reader (`#/notes`), pre-loaded to the exact Kinematics chapter. The journey has begun.

## PHASE 5 — DAILY STUDY SESSION

**Explain a complete study session:**

1. **Dashboard:** The student opens the app. The AI Mentor greets them.
2. **Today's Mission:** The student checks their 3 daily tasks. One is "Solve 20 Physics MCQs".
3. **Continue Learning:** They see "Physics: Kinematics (65%)" in the Continue Learning widget. They click it.
4. **Notes:** They are routed to `#/notes`. They read the remaining 35% of the theory. 
5. **AI Tutor:** They encounter a complex paragraph on Projectile Motion. They highlight it, click the AI Tutor sidebar, and type, "Explain this like I'm 5." The AI breaks it down. The student understands.
6. **MCQs (Question Bank):** They navigate to the Question Bank (`#/question-bank`) to complete their daily mission. They solve 20 Kinematics questions.
7. **Boss Challenge:** Because they finished the notes and scored well on the MCQs, the Kinematics node on their Study DNA (`#/progress`) unlocks the Boss Challenge. They trigger it. The screen goes dark red. A 60-second timer starts. They score 4/5, defeating the boss!
8. **Flashcards:** To cool down, they open the Flashcards Hub (`#/flashcards`) and do a quick 5-minute spaced repetition review of Chemistry formulas.
9. **Revision Queue:** They notice a red badge on the dashboard. It's the Revision Queue telling them they need to revise "Units & Dimensions" from last month. They complete a quick 5-question pop quiz.
10. **Analytics:** Before logging off, they check `#/analytics`. They see their study hours bar for today jump up by 2 hours.
11. **Logout:** They close the app, feeling accomplished.

**Explain every click:**
Every click is logged. Clicking a Notes chapter updates the `lastActivity` pointer. Clicking an MCQ answer immediately evaluates it (green/red) and shows the solution. Clicking "Claim Mission" triggers a confetti animation. 

**Explain what data gets saved:**
- `state.xp` increases.
- `state.missions` updates to completed.
- `state.analytics.studyHours` increments.
- Incorrect MCQ IDs are pushed to `state.mistakes`.

**Explain what rewards are earned:**
XP points are earned for reading notes, answering MCQs, and defeating bosses. Leveling up grants a "Level Up" badge. Claiming missions maintains their "Daily Streak".

---

## PHASE 6 — MOCK TEST FLOW

**Student opens Mock Test.**

1. **Start:** The student navigates to `#/mock-tests` and selects "JEE Full Mock 1".
2. **Instructions:** A dedicated instruction screen appears, detailing the marking scheme (+4/-1) and urging them to ensure 3 hours of uninterrupted time. They check "I agree" and click "Start Exam".
3. **Timer:** The UI transforms into Exam Mode. A strict countdown timer (03:00:00) anchors the top right.
4. **Question Navigation:** The right sidebar becomes a Question Palette (Grid of numbers 1-90). Gray = Unseen, Red = Unanswered, Green = Answered. The student clicks grid number '14' to jump directly to question 14.
5. **Mark for Review:** The student isn't sure about Q14. They select Option B, but click "Mark for Review & Next". The palette icon turns Purple with a green dot.
6. **Submit:** The timer hits 00:00:00, or the student manually clicks "Submit Exam". A confirmation prompt appears. They confirm.
7. **Result:** The screen instantly calculates the score. A massive dramatic reveal shows: "Score: 215 / 300". 
8. **Analysis:** The screen transitions to deep analytics: Time spent per subject, accuracy percentage, and a comparison against their "Target Score".
9. **Mistake Notebook:** Every question they got wrong or skipped is automatically pushed to their Mistake Notebook (`#/mistakes`) for weekend review.
10. **Revision Queue:** Topics where they scored poorly are immediately bumped up in priority in the spaced-repetition Revision Queue.
11. **AI Feedback:** The AI Mentor generates a custom report: *"Excellent work in Physics! But you lost 15 marks in Chemistry due to negative marking. Let's practice accuracy over speed tomorrow."*


## PHASE 7 — AI PERSONALIZATION

**Show how LMSDoors changes over time:**

**1 day:**
The platform is heavily reliant on the initial Onboarding answers. It assumes the student's weaknesses based on what they explicitly stated. The dashboard is clean, but the data is sparse.

**7 days:**
The AI has enough data to build a baseline. The Analytics Hub shows the first trends. The Revision Queue starts populating with topics learned on Day 1. The Daily Missions adapt—if the student ignored Math missions all week, the AI might lower the Math difficulty to encourage engagement.

**30 days:**
The AI Tutor now deeply understands the student's pacing. The Study Planner auto-adjusts, realizing the student reads theory slowly but solves MCQs fast. The Mistake Notebook is now full, and the AI starts clustering errors (e.g., "You have a chronic issue with Trigonometry identities").

**90 days:**
The platform feels like a digital twin of the student's brain. The "Continue Learning" widget predicts exactly what the student wants to do at 6 PM vs 9 AM. The College Predictor becomes highly accurate because it has 12 weeks of Mock Test data to extrapolate from.

**6 months:**
The AI Mentor transitions from a "Cheerleader" to a "Strategic Coach". It identifies high-yield topics the student has ignored and forces them into the Revision Queue. 

**How does AI become smarter?**
It moves from *Rule-Based* (Onboarding inputs) to *Behavioral* (Time spent per question, time of day active, accuracy variance).

**What new recommendations appear?**
Instead of generic "Read Next Chapter", it recommends: *"Your target is NIT Surathkal. To hit that, you need +15 marks in Physics. Master 'Rotational Mechanics' to guarantee those marks."*

---

## PHASE 8 — EXAM PREPARATION

**Explain what changes as the exam approaches:**

**180 days left:**
The platform focuses heavily on **Coverage**. The Study Planner ensures every node on the Study DNA is being unlocked. The AI Tutor emphasizes deep, conceptual understanding.

**90 days left:**
The platform pivots to **Consolidation**. The Revision Queue becomes aggressive. The frequency of Mock Tests in the Daily Missions increases from monthly to bi-weekly.

**30 days left:**
The platform enters **Exam Mode**. Theory (Notes) is de-emphasized. The Dashboard pushes PYQs (Previous Year Questions) and Full Mock Tests to the very top. The AI Mentor's tone becomes highly focused on time management and silly mistake reduction.

**7 days left:**
The platform restricts learning *new* concepts. The Study Planner actively blocks the student from starting fresh chapters, instead generating "Confidence Booster" quizzes from their strongest subjects to keep morale high. 

**1 day left:**
The platform locks down heavy study modules. The Dashboard shows a calm, minimalist screen. The AI Mentor delivers a final, highly personalized motivational speech based on their 2-year journey, reminding them of the 5,000 questions they successfully solved.

---

## PHASE 9 — ADMISSION JOURNEY

**After exam results:**

**College Predictor:**
The student enters their *actual* official rank. The Predictor transforms from "Probabilities" to "Certainties". It generates a definitive list of colleges they clear the cutoff for.

**DASA / CIWG:**
For NRI students, the DASA hub becomes the command center. They monitor the official DASA round 1/2/3 cutoffs directly within the app.

**Document Checklist:**
The checklist goes from "Planning" to "Execution". The UI turns red if a mandatory document (like NRI sponsorship certificate) is unchecked 3 days before counseling begins.

**College Comparison:**
They are torn between NIT Warangal and NIT Surathkal. They use the comparison tool to weigh placement stats, hostel fees, and DASA seat availability side-by-side.

**Choice Filling (Counselling):**
The AI acts as a strategic advisor, simulating the optimal order of preferences to maximize their chances in the JoSAA or DASA allocation rounds based on historical algorithms.


## PHASE 10 — LONG TERM USER

**Explain how LMSDoors behaves after:**

**1 Year:**
The user's `state.xp` is massive. They are Level 45. They are a respected veteran in the Community Hub (`#/community`), answering doubts for newer students to maintain their leaderboard rank. 

**What memories does AI have?**
The AI Tutor remembers explanations that worked well for the student 8 months ago. (e.g., "Remember when we used the water pipe analogy for electricity? Let's use that again for fluid dynamics.")

**What analytics become available?**
Year-over-year growth charts. The "Study Wrapped" feature generates a highly emotional, shareable recap of their entire 365-day journey, highlighting their lowest point and how they recovered from it.

**How does personalization evolve?**
The app becomes almost entirely proactive. Instead of the student searching for what to study, the app dictates the perfect 2-hour daily regimen upon login, because it has enough data to know exactly what yields the highest ROI for that specific brain.

---

## THE COMPLETE USER JOURNEY FLOWCHART

This chronological map visualizes the macro-journey of a successful LMSDoors student.

```mermaid
graph TD
    %% Phase 1 & 2: Discovery and Auth
    A[Stressed Google Search] --> B[LMSDoors Home Page]
    B --> C{Reads Admissions & Features}
    C -->|Builds Trust| D[Clicks 'Start Learning']
    D --> E[Sign Up & OTP Verification]
    
    %% Phase 3: Onboarding
    E --> F[AI Onboarding Modal]
    F --> G[Inputs Target Exam & Weaknesses]
    G --> H[Clicks 'Build AI Journey']
    
    %% Phase 4 & 5: Core Loop
    H --> I[Personalized Dashboard]
    I --> J[Checks Daily Mission]
    J --> K[Continue Learning Widget]
    K --> L[Notes Reader]
    L -->|Gets Stuck| M[Asks AI Tutor]
    M -->|Understands| N[Question Bank MCQs]
    N --> O[Triggers Boss Challenge]
    
    %% Phase 6: Assessment & Review
    O -->|End of Week| P[Full Mock Test]
    P --> Q[Deep Analytics Hub]
    Q --> R[Mistake Notebook Populates]
    R --> S[Spaced Repetition Revision Queue]
    
    %% Phase 7 & 8: Late Game
    S --> T[6 Months Later: Intense Personalization]
    T --> U[30 Days to Exam: PYQs & Mocks Focus]
    
    %% Phase 9: Admissions
    U --> V[Final Exam Day]
    V --> W[Enters Score in College Predictor]
    W --> X[Uses DASA/CIWG Hub]
    X --> Y[AI Counselling & Choice Filling]
    Y --> Z((Secures Dream College Admission))
    
    %% Styling
    classDef highlight fill:#6366f1,stroke:#4f46e5,stroke-width:2px,color:white;
    class Z highlight;
```

---

*This concludes the complete LMSDoors User Journey Blueprint. This document serves as the true north for product development, ensuring every line of code written serves this exact narrative.*

