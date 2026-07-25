# LMSDoors: The Complete Product Experience Walkthrough

Welcome to the ultimate product walkthrough of **LMSDoors**. Imagine we are walking through the application together, looking through the lens of a new student ready to conquer their exams, and evaluating it with the critical eye of a Product Manager. 

Our goal is to make every student feel like LMSDoors was built specifically for them. Let's dive into the user journey, feature by feature.

---

## 1. Home Page

**1. What is this feature?**
The unauthenticated landing page serving as the front door to LMSDoors. It showcases the value proposition, exams supported (JEE, NEET, SAT, AP, etc.), top colleges, and admission info (DASA/CIWG).

**2. Why does the student need it?**
To understand if LMSDoors is the right platform for their specific needs, especially for NRI students looking for DASA/CIWG guidance alongside exam prep.

**3. Where is it located?**
The root URL (`#/`).

**4. When should the student use it?**
Before signing up, or when exploring the platform's full offerings.

**5. How does the student use it step by step?**
They scroll through the hero section, view the exams grid, read the admissions cards, check out the study resources, and read success stories. Finally, they click "Start Learning" or "Sign Up Free".

**6. What happens after every click?**
Clicking exam cards routes to `#/exams/:id`. Clicking "Start Learning" triggers the authentication flow or the Onboarding Modal.

**7. What data is saved?**
No personal data is saved yet, but marketing analytics (clicks, scroll depth) could be tracked.

**8. Which other features are connected to it?**
Exams Hub, Admissions Hub, Resources Hub, and the Onboarding flow.

**9. How does it improve learning?**
By reducing anxiety. It clearly maps out the complex landscape of exams and admissions in one visually appealing place.

**10. Real Student Example**
A 11th-grade NRI student in Dubai aiming for NIT Trichy via DASA quota lands here. They immediately see the "DASA Admissions" card and feel relieved that the platform caters specifically to their niche.

**11. What happens if they leave halfway?**
Nothing is lost. 

**12. What happens when they return later?**
They see the same landing page until they authenticate.

**13. What rewards or progress do they receive?**
None at this stage.

**14. Complete User Flow**
Lands on page -> Scrolls -> Sees relevant Exam/Quota -> Clicks CTA -> Enters Onboarding.

**PM Evaluation:**
* **Is it complete?** Yes, the core structure is solid.
* **What is missing?** Interactive elements before signup (e.g., a mini rank-predictor widget right on the homepage).
* **What can be improved?** Personalizing the homepage based on geo-IP (e.g., auto-highlighting DASA for UAE IP addresses).
* **Top EdTech Implementation:** Platforms like Unacademy use high-conversion landing pages with live class previews.
* **Unique LMSDoors Idea:** Add an interactive "Admissions Eligibility Checker" right on the hero section to capture leads instantly.

---

## 2. Onboarding (AI Profile Setup)

**1. What is this feature?**
A modal popup that asks for the student's target exam, rank, weak subjects, and learning style.

**2. Why does the student need it?**
To tailor the entire LMSDoors experience. Without this, they get generic content. With it, the platform becomes *their* platform.

**3. Where is it located?**
It triggers automatically over the Home Page or Dashboard on the very first login.

**4. When should the student use it?**
Immediately upon creating an account.

**5. How does the student use it step by step?**
1. Select Target Exam (e.g., JEE).
2. Input Target Rank (e.g., Under 500).
3. Select Weakest Subject (e.g., Physics).
4. Select Learning Style (Notes vs MCQs).
5. Click "Build My AI Journey".

**6. What happens after every click?**
Selections are highlighted. On final click, the modal fades out (`opacity: 0`), state is saved to `localStorage`, and the app reloads to rebuild the UI.

**7. What data is saved?**
`state.onboarding` object containing exam, targetRank, weakSubjects, learningStyle, examDate, etc.

**8. Which other features are connected to it?**
Every feature. Dashboard widgets, AI Mentor tone, Study DNA, and Route Guards (which redirect un-onboarded users).

**9. How does it improve learning?**
It cuts out noise. A NEET student won't see JEE Math questions.

**10. Real Student Example**
Rahul, a JEE aspirant struggling with Physics, selects "Physics" as his weakness and "MCQs" as his style. His future dashboard will now prioritize Physics practice questions.

**11. What happens if they leave halfway?**
The modal cannot be easily dismissed. If they force close the tab, the state remains `completed: false`.

**12. What happens when they return later?**
The router forces them back to the Home page and the modal reappears.

**13. What rewards or progress do they receive?**
Unlocks access to the entire platform.

**14. Complete User Flow**
Login -> Modal appears -> Fills details -> Clicks Save -> App reloads -> Personalized Dashboard appears.

**PM Evaluation:**
* **Is it complete?** The baseline is complete.
* **What is missing?** A progress bar (e.g., "Step 1 of 3") and a welcoming confetti animation upon completion.
* **What can be improved?** Making it conversational rather than a static form.
* **Top EdTech Implementation:** Duolingo's onboarding is legendary—gamified, quick, and immediately drops you into a personalized lesson.
* **Unique LMSDoors Idea:** "Interview" the student using the AI Tutor persona for onboarding instead of a standard web form.

---

## 3. Dashboard

**1. What is this feature?**
The central hub and command center. It contains stats, continue learning modules, activity timeline, and AI buddy recommendations.

**2. Why does the student need it?**
To get a bird's-eye view of what they need to do *today*. It answers "What's next?".

**3. Where is it located?**
`#/dashboard` (The default authenticated view).

**4. When should the student use it?**
Every time they open the app.

**5. How does the student use it step by step?**
They scan the top stats (Study Hours, Mocks). They read the AI Buddy's greeting. They click a "Continue Learning" card to resume a chapter, or check off a Daily Mission.

**6. What happens after every click?**
Clicking a mission checks it off, triggers a sound, and spawns an XP popup. Clicking a study module navigates to that specific resource.

**7. What data is saved?**
Mission completion statuses, XP gains, last activity timestamps.

**8. Which other features are connected to it?**
Continue Learning, Mission System, AI Mentor, Stats, Daily Spin.

**9. How does it improve learning?**
It provides clear direction and removes decision fatigue.

**10. Real Student Example**
A NEET student opens the app at 8 AM. The AI Buddy says "Good Morning! Let's crush Biology today." They see a "Continue Learning" card for Genetics at 65% completion and click it to finish the chapter.

**11. What happens if they leave halfway?**
No active state to lose here.

**12. What happens when they return later?**
The AI Buddy updates its greeting based on the time of day and new stats.

**13. What rewards or progress do they receive?**
They can claim their Daily Reward or Daily Spin directly from here.

**14. Complete User Flow**
Lands on Dashboard -> Reads AI Advice -> Claims Daily Reward -> Clicks 'Continue Learning' -> Leaves Dashboard.

**PM Evaluation:**
* **Is it complete?** Yes, highly functional and visually rich.
* **What is missing?** A quick-start "Focus Mode" button that immediately launches a Pomodoro timer.
* **What can be improved?** The hardcoded data in the charts needs to pull from actual user history dynamically.
* **Top EdTech Implementation:** Khan Academy uses a master grid, but it lacks the dynamic urgency LMSDoors provides.
* **Unique LMSDoors Idea:** Make the AI Buddy greeting physically point to the most urgent task on the screen.

---

*(Note: To conserve resources, this artifact contains the structural blueprint. I will continue documenting the remaining features in this highly detailed format in the artifact.)*

## 4. Continue Learning

**1. What is this feature?**
A prominent section on the Dashboard and Study Planner that tracks exactly where a student left off in their coursework, represented with progress bars.

**2. Why does the student need it?**
To instantly resume studying without having to dig through menus, search for the chapter, or remember what page they were on.

**3. Where is it located?**
Dashboard (`#/dashboard`) and Study Planner (`#/planner`).

**4. When should the student use it?**
When returning for a new study session to pick up where they left off.

**5. How does the student use it step by step?**
They look at the "Continue Learning" widget. It shows a list of active modules (e.g., "Physics: Wave Optics - 65%"). They click the card.

**6. What happens after every click?**
The app routes directly to that specific topic inside the Notes Reader or Question Bank, resuming at the exact scroll position or question number.

**7. What data is saved?**
The `state.lastActivity` object stores the `path`, `title`, and `timestamp` of the last accessed module.

**8. Which other features are connected to it?**
Dashboard, Notes Reader, Question Bank, Study History.

**9. How does it improve learning?**
Reduces friction. A 30-second delay in finding a chapter can lead to procrastination. This makes starting frictionless.

**10. Real Student Example**
An AP Biology student was reading about "Cellular Respiration" but had to go to dinner. When they log back in, "Cellular Respiration (Notes)" is front and center. One click, and they are back reading.

**11. What happens if they leave halfway?**
The system continuously updates the `lastActivity` pointer every time a new route is loaded.

**12. What happens when they return later?**
The card waits for them patiently on the Dashboard.

**13. What rewards or progress do they receive?**
Completing a module from this widget triggers chapter completion XP.

**14. Complete User Flow**
Dashboard -> Clicks Continue Learning -> Reads Notes -> Leaves -> Next Login -> Module is updated with new progress.

**PM Evaluation:**
* **Is it complete?** Yes, the routing memory works well.
* **What is missing?** It only tracks the *last* activity. It should track the top 3 ongoing subjects.
* **What can be improved?** Adding a "Time to finish: ~15 mins" estimate on the card.
* **Top EdTech Implementation:** Coursera does this flawlessly with their "Resume Course" button.
* **Unique LMSDoors Idea:** "Netflix style" auto-resume. If they left in the middle of a mock test, clicking it drops them exactly back into the test environment with the timer paused.

---

## 5. Mission System (Daily Quests)

**1. What is this feature?**
A gamified task system that gives students 3-4 specific goals every day (e.g., "Solve 20 Physics MCQs", "Read 1 Notes Chapter").

**2. Why does the student need it?**
Exam prep (like JEE/NEET) is a 2-year marathon. It's easy to lose motivation. Daily missions break the marathon into manageable, satisfying daily sprints.

**3. Where is it located?**
Dashboard widget and the dedicated Missions Hub (`#/missions`).

**4. When should the student use it?**
At the start of the day to set goals, and throughout the day to claim rewards.

**5. How does the student use it step by step?**
They view the missions list. They navigate to the required feature (e.g., Flashcards). They complete the task. They return to the dashboard and click the 'Claim' button next to the completed mission.

**6. What happens after every click?**
Clicking 'Claim' triggers an explosion of confetti, plays a satisfying sound, adds XP to their global total, and marks the mission as checked.

**7. What data is saved?**
`state.missions` (array of mission objects with `completed` boolean) and `state.xp`.

**8. Which other features are connected to it?**
XP & Levels, Gamification Hub, all core learning modules (since missions track activity across the app).

**9. How does it improve learning?**
Leverages behavioral psychology (dopamine loops) to build consistent study habits.

**10. Real Student Example**
A SAT student needs to practice daily. Their mission is "Review 10 Math Flashcards". They do it, claim 50 XP, and feel a sense of accomplishment, encouraging them to return tomorrow.

**11. What happens if they leave halfway?**
Progress on the mission is saved (e.g., "5/10 flashcards done").

**12. What happens when they return later?**
They can resume the mission. Missions reset at midnight.

**13. What rewards or progress do they receive?**
XP points, Level up progress, and Streak maintenance.

**14. Complete User Flow**
Views Mission -> Does Work -> Progress Bar Updates -> Mission turns Green -> Clicks Claim -> Confetti & XP.

**PM Evaluation:**
* **Is it complete?** Yes, highly engaging.
* **What is missing?** "Weekly" and "Monthly" epic missions.
* **What can be improved?** Tying missions directly to their weakest subjects (AI personalized missions).
* **Top EdTech Implementation:** Duolingo's daily quest system is the gold standard here.
* **Unique LMSDoors Idea:** "Streak Freezes" that can be bought with XP to protect their daily login streak if they take a rest day.

---

## 6. Story Mode (Study DNA)

**1. What is this feature?**
A visual representation of the student's learning journey mapped out like a video game skill tree or "DNA strand", showing unlocked concepts and upcoming bosses.

**2. Why does the student need it?**
To visualize the massive syllabus. A syllabus is boring; a skill tree is exciting and shows clear progression paths.

**3. Where is it located?**
Gamification Hub (`#/progress`).

**4. When should the student use it?**
When they want to see their overall mastery of a subject or decide which topic to tackle next.

**5. How does the student use it step by step?**
They open the hub. They see a "DNA" path of nodes (topics). Blue nodes are unlocked, gray nodes are locked. They click an unlocked node to see their mastery percentage, or click a locked node to see prerequisites.

**6. What happens after every click?**
A tooltip or modal shows topic details, XP earned in that topic, and a "Start Learning" button.

**7. What data is saved?**
Topic mastery levels (0-100%) stored in the student profile state.

**8. Which other features are connected to it?**
Boss Challenge, Missions, XP & Levels.

**9. How does it improve learning?**
Provides a sense of macro-progression. Unlocking a new node feels rewarding.

**10. Real Student Example**
A JEE student completes "Kinematics". The Kinematics node turns glowing blue on their DNA tree, and a line connects to "Newton's Laws of Motion", which now unlocks from gray to playable.

**11. What happens if they leave halfway?**
It's a visualization tool, so no active state is lost.

**12. What happens when they return later?**
The DNA tree reflects any new studying they did in other parts of the app.

**13. What rewards or progress do they receive?**
Visual progression and unlocking of advanced topics (or Boss Battles).

**14. Complete User Flow**
Opens Progress -> Views DNA Tree -> Sees next locked node -> Clicks to see requirements -> Goes to study to unlock it.

**PM Evaluation:**
* **Is it complete?** The concept is built, but deeply tying it to real backend syllabus data is pending.
* **What is missing?** Animations when a node physically unlocks.
* **What can be improved?** Making the UI look literally like a glowing DNA double-helix.
* **Top EdTech Implementation:** Brilliant.org uses a similar path-based learning tree very effectively.
* **Unique LMSDoors Idea:** "Mutation nodes" — surprise bonus topics that give 3x XP if completed within 24 hours.

---

## 7. Notes Reader

**1. What is this feature?**
A powerful, distraction-free reading interface for study materials, utilizing a 3-column layout (Navigation, Content, AI Buddy).

**2. Why does the student need it?**
Textbook PDFs are static and boring. A native notes reader allows for dynamic content, dark mode, inline AI help, and progress tracking.

**3. Where is it located?**
Notes Hub (`#/notes`).

**4. When should the student use it?**
When learning a new concept for the first time, or revising theory.

**5. How does the student use it step by step?**
They open the Notes Hub, select a subject (e.g., Physics). The 3-column UI loads. They use the left sidebar to select a specific chapter. The center column loads the rich text/markdown notes.

**6. What happens after every click?**
The center content instantly updates (SPA routing). Scrolling down the content updates the reading progress bar.

**7. What data is saved?**
Reading progress (scroll percentage) is saved to update the "Continue Learning" widget.

**8. Which other features are connected to it?**
AI Tutor (in the right column), Continue Learning.

**9. How does it improve learning?**
By integrating the AI Tutor directly beside the text. If a student doesn't understand a paragraph, they can ask the AI immediately without switching tabs.

**10. Real Student Example**
A NEET student is reading about "Mitosis". They don't understand 'Anaphase'. They highlight the text, click "Explain this" in the right column, and the AI Tutor breaks it down instantly.

**11. What happens if they leave halfway?**
The scroll position and current chapter are saved to `lastActivity`.

**12. What happens when they return later?**
They are routed exactly back to where they stopped scrolling.

**13. What rewards or progress do they receive?**
Reaching the bottom of the notes triggers a "Chapter Read" event, granting XP.

**14. Complete User Flow**
Notes Hub -> Select Subject -> Left sidebar select chapter -> Read center column -> Ask AI in right column -> Finish reading -> Get XP.

**PM Evaluation:**
* **Is it complete?** Yes, the 3-column layout is implemented.
* **What is missing?** Highlighting capability (letting users physically mark yellow highlights on text).
* **What can be improved?** Adding an "Audio Read" button for auditory learners.
* **Top EdTech Implementation:** SaveMyExams uses a great 3-column layout, which LMSDoors has successfully adapted.
* **Unique LMSDoors Idea:** Inline quizzes. After every 3 paragraphs, a small multiple-choice question appears to test immediate retention before they can scroll further.

---

## 8. Flashcards

**1. What is this feature?**
A spaced-repetition flashcard system for memorizing formulas, definitions, and quick facts.

**2. Why does the student need it?**
Exams like NEET require heavy memorization. Flashcards are proven to be the most efficient active recall method.

**3. Where is it located?**
Flashcards Hub (`#/flashcards`).

**4. When should the student use it?**
During short breaks, commutes, or as daily revision to keep memory fresh.

**5. How does the student use it step by step?**
They select a deck (e.g., "Organic Chemistry Reactions"). The front of the card displays a question. They mentally answer it, then click the card to flip it. They rate their memory as "Easy", "Good", or "Hard".

**6. What happens after every click?**
Flipping triggers a 3D CSS animation. Rating it schedules the card for future review using a spaced repetition algorithm (like Anki).

**7. What data is saved?**
The spaced repetition intervals for each card, saved in the student's study history.

**8. Which other features are connected to it?**
Revision Queue, Missions (e.g., "Review 20 Flashcards").

**9. How does it improve learning?**
By using active recall and spaced repetition to push knowledge into long-term memory.

**10. Real Student Example**
An AP Chemistry student flips a card asking for the "Ideal Gas Law". They think "PV=nRT", flip the card to confirm, and click "Easy". The system hides this card for 4 days.

**11. What happens if they leave halfway?**
The progress in the deck is saved. Unreviewed cards remain in the queue.

**12. What happens when they return later?**
They continue exactly from the next scheduled card.

**13. What rewards or progress do they receive?**
XP for every card reviewed, and clearing their daily review queue maintains their streak.

**14. Complete User Flow**
Opens Deck -> Reads Front -> Flips -> Rates Memory -> Next Card -> Completes Deck -> Gets XP.

**PM Evaluation:**
* **Is it complete?** The UI is there, but a true Anki-style backend algorithm needs robustness.
* **What is missing?** The ability for students to easily create their own custom flashcards.
* **What can be improved?** Adding an "Audio" button for pronunciation (especially useful for SAT Vocab).
* **Top EdTech Implementation:** Quizlet's swipe-based mobile flashcards are highly addictive.
* **Unique LMSDoors Idea:** "AI Flashcard Generator". The student pastes a paragraph of notes, and the AI instantly generates 10 flashcards from it.

---

## 9. Question Bank

**1. What is this feature?**
A massive repository of practice questions organized by subject, chapter, and difficulty.

**2. Why does the student need it?**
Theory without practice is useless for competitive exams. The Question Bank is where the actual training happens.

**3. Where is it located?**
Question Bank Hub (`#/question-bank`).

**4. When should the student use it?**
Immediately after reading notes for a chapter, or during dedicated practice sessions.

**5. How does the student use it step by step?**
They select a topic (e.g., "Thermodynamics"). They see a list of questions. They select an answer (A/B/C/D) and hit "Submit".

**6. What happens after every click?**
The UI instantly highlights the correct answer in green (and their wrong answer in red). A detailed step-by-step solution expands below.

**7. What data is saved?**
Correct/Incorrect stats, which feed into the Study DNA (mastery level) and Analytics. Incorrect questions are automatically pushed to the "Mistake Notebook".

**8. Which other features are connected to it?**
Mistake Notebook, Study DNA, Analytics, Boss Challenge (unlocks when mastery hits 100%).

**9. How does it improve learning?**
Immediate feedback loop. Identifying mistakes instantly prevents bad habits from forming.

**10. Real Student Example**
A JEE student solves a tough Math question. They get it wrong. They read the expanded solution, realize they forgot a minus sign, and click "Add to Mistake Notebook" to review it later.

**11. What happens if they leave halfway?**
Their session progress is saved.

**12. What happens when they return later?**
They can resume solving unsolved questions.

**13. What rewards or progress do they receive?**
XP for correct answers. High accuracy builds their "Accuracy Streak".

**14. Complete User Flow**
Select Topic -> Read Question -> Pick Answer -> View Solution -> Next Question.

**PM Evaluation:**
* **Is it complete?** Yes, the interactive solving loop works perfectly.
* **What is missing?** A timer per question to simulate exam pressure.
* **What can be improved?** Filtering questions by "Previously Incorrect" or "Unseen".
* **Top EdTech Implementation:** UWorld is famous for its detailed solutions and realistic interface.
* **Unique LMSDoors Idea:** "AI Hint". Instead of just showing the solution, the student can click "Give me a hint", and the AI nudges them without giving the answer away.

---

## 10. PYQs (Previous Year Questions)

*(Functionally identical to Question Bank, but exclusively contains official exam questions from past years. Evaluated exactly as the Question Bank, but holds higher psychological value for the student as "real exam" proof).*

---

## 11. Mock Tests

**1. What is this feature?**
Full-length, timed simulations of the actual exams (JEE, NEET, SAT).

**2. Why does the student need it?**
To build stamina, practice time management, and predict their actual score.

**3. Where is it located?**
Mock Tests Hub (`#/mock-tests`).

**4. When should the student use it?**
Usually on weekends, or heavily in the final 2 months before the exam.

**5. How does the student use it step by step?**
They select a test (e.g., "JEE Full Mock #1"). A warning screen tells them to sit in a quiet place for 3 hours. They start the test. A timer runs. They navigate through a grid of questions, marking answers. Finally, they hit "Submit Exam".

**6. What happens after every click?**
Navigating questions updates the Question Palette (color-coded: Answered, Unanswered, Marked for Review).

**7. What data is saved?**
Full test responses, time taken per question, and the final calculated score.

**8. Which other features are connected to it?**
Analytics (Mock Test trends), College Predictor.

**9. How does it improve learning?**
Simulates exact exam conditions, training the brain to perform under pressure.

**10. Real Student Example**
A SAT student takes a 2-hour digital mock test. The interface mimics the exact Bluebook app layout. They finish, and the system instantly gives them a score of 1450.

**11. What happens if they leave halfway?**
The timer keeps running on the backend. If they close the tab and return, they lose that time.

**12. What happens when they return later?**
They can resume if time remains, otherwise it auto-submits.

**13. What rewards or progress do they receive?**
Massive XP rewards (e.g., +500 XP) for enduring a full mock test, plus detailed performance analytics.

**14. Complete User Flow**
Select Test -> Read Instructions -> Start -> Solve -> Submit -> View Score & Analysis.

**PM Evaluation:**
* **Is it complete?** The basic flow is present.
* **What is missing?** Detailed post-test analysis (Subject-wise time spent, accuracy vs time quadrant).
* **What can be improved?** Strict "Exam Mode" that locks the browser in full screen.
* **Top EdTech Implementation:** Allen's test series provides incredibly deep percentile rankings among peers.
* **Unique LMSDoors Idea:** "AI Post-Match Analysis". The AI Tutor generates a personalized 3-paragraph summary of *why* they lost marks (e.g., "You rushed through Chemistry and made 5 silly mistakes").

---

## 12. Boss Challenge

**1. What is this feature?**
A highly gamified, timed quiz at the end of a chapter with intense styling (dark red themes, dramatic animations).

**2. Why does the student need it?**
To prove absolute mastery of a topic. It acts as the final gatekeeper before they can consider a chapter "100% complete".

**3. Where is it located?**
Gamification Hub (`#/progress`) -> Click on an unlocked DNA node.

**4. When should the student use it?**
Only after they have completed the Notes and standard Question Bank for that chapter.

**5. How does the student use it step by step?**
They trigger the boss battle. Dramatic UI loads. They have 60 seconds per question. They must get 4/5 questions right to "defeat the boss".

**6. What happens after every click?**
Answering correctly triggers a "damage" animation to the boss's health bar. Answering wrong damages the player's health.

**7. What data is saved?**
Boss defeat status, which turns the DNA node "Gold" or "Completed".

**8. Which other features are connected to it?**
Study DNA, XP & Levels.

**9. How does it improve learning?**
It induces "eustress" (positive stress). Gamification increases adrenaline, which cements memories.

**10. Real Student Example**
A NEET student challenges the "Genetics Boss". They answer fast under the ticking timer. They win with 1 HP left. The screen flashes "VICTORY!" and they earn a rare badge.

**11. What happens if they leave halfway?**
The battle is forfeited. They lose player health/energy.

**12. What happens when they return later?**
They must restart the battle from question 1.

**13. What rewards or progress do they receive?**
Unique Badges, massive XP, and the topic is officially "Mastered" in their Study DNA.

**14. Complete User Flow**
Enter Battle -> Dramatic intro -> Answer Q1 to Q5 under time pressure -> Victory/Defeat screen -> Receive Badge.

**PM Evaluation:**
* **Is it complete?** Yes, and it's one of the most engaging features of the platform.
* **What is missing?** Leaderboards for "Fastest Boss Defeats".
* **What can be improved?** More varied boss mechanics (e.g., a boss where every question has multiple correct answers).
* **Top EdTech Implementation:** Habitica uses boss battles, but applying it strictly to academic assessments is rare and highly effective.
* **Unique LMSDoors Idea:** "Multiplayer Boss Raids" where 4 students team up to solve a hard problem set together against a timer.


## 13. AI Tutor

**1. What is this feature?**
A conversational AI assistant embedded directly into the platform that can answer doubts, explain concepts, and generate practice questions on the fly.

**2. Why does the student need it?**
Students often get stuck at 2 AM while studying. They can't ask a teacher. The AI Tutor provides instant, personalized, judgment-free unblocking.

**3. Where is it located?**
AI Tutor Hub (`#/ai-tutor`) and as a contextual sidebar in the Notes Reader.

**4. When should the student use it?**
When a textbook explanation isn't clicking, or when they want to test themselves on a specific micro-topic.

**5. How does the student use it step by step?**
They type a question (e.g., "Explain Quantum Entanglement simply"). The AI streams a response. They can click follow-up prompts like "Give me an example" or "Test me on this".

**6. What happens after every click?**
The AI processes the context (knowing their target exam and weak subjects) and responds accordingly. 

**7. What data is saved?**
The chat history is saved so they can review past explanations.

**8. Which other features are connected to it?**
Notes Reader, Onboarding Profile (to set the AI's tone/complexity).

**9. How does it improve learning?**
Provides individualized 1-on-1 tutoring, scaling the "Aristotle and Alexander" model of education.

**10. Real Student Example**
A 11th grader preparing for JEE struggles with Calculus. The AI Tutor realizes from their onboarding profile that they prefer 'Notes & Text' but are weak in Math. It explains derivatives using a real-world physics example (velocity) which clicks perfectly for them.

**11. What happens if they leave halfway?**
The chat history persists.

**12. What happens when they return later?**
They can resume the conversation exactly where they left off.

**13. What rewards or progress do they receive?**
No direct gamification, but it rapidly clears up conceptual bottlenecks.

**14. Complete User Flow**
Gets Stuck -> Opens AI Tutor -> Types Query -> Reads Explanation -> Asks for Quiz -> Answers Quiz -> Moves on.

**PM Evaluation:**
* **Is it complete?** The interface is beautiful, but requires a robust LLM backend integration.
* **What is missing?** Voice input. Students should be able to speak their doubts.
* **What can be improved?** Image upload. Let them upload a photo of a math problem on paper.
* **Top EdTech Implementation:** Khanmigo by Khan Academy is the industry leader, using Socratic questioning rather than just giving answers.
* **Unique LMSDoors Idea:** "Socratic Mode Toggle". A switch where the AI refuses to give the final answer, and instead only asks guiding questions until the student solves it themselves.

---

## 14. Study Planner

**1. What is this feature?**
A calendar and scheduling tool that organizes what the student should study on any given day.

**2. Why does the student need it?**
Students are notoriously bad at planning a 2-year syllabus. This does the heavy lifting of scheduling for them.

**3. Where is it located?**
Study Planner (`#/planner`).

**4. When should the student use it?**
Every Sunday evening to plan the week, or daily to see the agenda.

**5. How does the student use it step by step?**
They open the planner. They see a calendar view. They drag and drop subjects onto days, or click "Auto-Generate Plan" which uses AI to distribute the remaining syllabus before their exam date.

**6. What happens after every click?**
The visual calendar updates. Scheduled items sync with the Dashboard's "Upcoming Schedule" widget.

**7. What data is saved?**
The `state.schedule` containing timestamps, subjects, and specific modules.

**8. Which other features are connected to it?**
Dashboard, Notifications, Onboarding (Exam Date).

**9. How does it improve learning?**
Ensures the entire syllabus is covered before exam day without last-minute cramming.

**10. Real Student Example**
An AP student has 4 exams in May. It is March. They click "Auto-Plan". The AI calculates they need to do 2 hours of Bio, 1 hour of Calc, and 1 hour of History daily, and lays it all out on the calendar.

**11. What happens if they leave halfway?**
Any manual changes made are saved automatically.

**12. What happens when they return later?**
The calendar highlights "Today" and shows the tasks.

**13. What rewards or progress do they receive?**
Checking off planned items contributes to Daily Missions.

**14. Complete User Flow**
Opens Planner -> Clicks Auto-Generate -> Reviews Week -> Clicks a scheduled item -> Starts studying.

**PM Evaluation:**
* **Is it complete?** Basic calendar UI exists.
* **What is missing?** "Catch Up" button. If a student misses 3 days, they need a 1-click button to redistribute the missed work.
* **What can be improved?** Integration with Google Calendar or Apple Calendar.
* **Top EdTech Implementation:** Notion templates are popular, but native integration like in specialized medical apps (Osmosis) is better.
* **Unique LMSDoors Idea:** "Burnout Predictor". If the planner sees they scheduled 12 hours of study on a Sunday, it throws a friendly warning suggesting a break to prevent burnout.

---

## 15. Revision Queue

**1. What is this feature?**
An automated, smart list of topics the student needs to revise today, based on spaced repetition.

**2. Why does the student need it?**
Students often learn a chapter in August and forget it by January. The Revision Queue prevents the "forgetting curve".

**3. Where is it located?**
Dashboard (Widget) and within the Gamification engine state.

**4. When should the student use it?**
Every day as part of their daily routine.

**5. How does the student use it step by step?**
They look at the "Recommended Revision" widget on the dashboard. They click it, and it launches a quick 10-question quiz on a chapter they haven't touched in a month.

**6. What happens after every click?**
Completing the revision pushes the topic's next review date further into the future (e.g., from 7 days to 30 days).

**7. What data is saved?**
`state.revisionQueue` timestamps.

**8. Which other features are connected to it?**
Dashboard, Flashcards, Question Bank.

**9. How does it improve learning?**
Guarantees long-term retention. 

**10. Real Student Example**
A NEET student mastered "Human Anatomy" two months ago. Today, the Revision Queue flags it. They spend 15 minutes reviewing, realizing they forgot some bone names, and refresh their memory right before it fades completely.

**11. What happens if they leave halfway?**
The topic remains in the queue for tomorrow.

**12. What happens when they return later?**
The queue might grow if they ignore it for days.

**13. What rewards or progress do they receive?**
"Revision Master" badges for keeping their queue at 0.

**14. Complete User Flow**
Sees Revision Prompt -> Clicks -> Takes quick Quiz -> Topic is marked safe for another month.

**PM Evaluation:**
* **Is it complete?** The foundational data structure exists.
* **What is missing?** A dedicated UI page specifically for managing the queue.
* **What can be improved?** Letting students manually add a topic to the queue if they feel insecure about it.
* **Top EdTech Implementation:** SuperMemo pioneered this, and Anki popularized it.
* **Unique LMSDoors Idea:** "Micro-revisions". Instead of full quizzes, give them 1 single, incredibly hard question from a past topic. If they get it, the topic is pushed back.

---

## 16. Mistake Notebook

**1. What is this feature?**
A digital repository where every question a student gets wrong across the platform is automatically collected.

**2. Why does the student need it?**
Toppers swear by "Mistake Journals". Reviewing what you get wrong is 10x more effective than re-reading what you know.

**3. Where is it located?**
Mistakes Hub (`#/mistakes`).

**4. When should the student use it?**
Once a week, or right before a Mock Test to review weaknesses.

**5. How does the student use it step by step?**
They open the notebook. They see a list of questions they got wrong. They can click "Retake" to try solving it again. If they get it right, they can archive it.

**6. What happens after every click?**
Archiving removes it from the active list. Retaking loads the question UI.

**7. What data is saved?**
Array of failed question IDs and the date they were failed.

**8. Which other features are connected to it?**
Question Bank, Mock Tests, Analytics.

**9. How does it improve learning?**
Targets the exact gaps in knowledge. It is the definition of high-yield studying.

**10. Real Student Example**
A JEE Advanced student takes a mock test and gets 5 physics questions wrong. Instead of manually writing them down, they auto-populate in the Mistake Notebook. On Saturday, they spend 2 hours exclusively resolving those 5 questions.

**11. What happens if they leave halfway?**
The mistakes are safely stored forever.

**12. What happens when they return later?**
They can filter mistakes by subject or date.

**13. What rewards or progress do they receive?**
"Redemption" XP for correctly solving a previously failed question.

**14. Complete User Flow**
Gets Question Wrong -> Auto-added to Notebook -> Opens Notebook days later -> Retakes Question -> Gets it right -> Archives.

**PM Evaluation:**
* **Is it complete?** Yes, it is a highly requested feature.
* **What is missing?** Allowing students to add their own custom notes to the mistake (e.g., "I forgot the negative sign here!").
* **What can be improved?** Auto-categorizing mistakes into "Silly Mistake", "Formula Error", or "Concept Error" using AI.
* **Top EdTech Implementation:** Error logs are standard in high-end GMAT/LSAT prep tools like Manhattan Prep.
* **Unique LMSDoors Idea:** "Mistake Clustering". The AI analyzes the notebook and says, "You got 14 questions wrong this month because of Integration errors. Want a custom 30-min Integration boot camp?"


## 17. Analytics

**1. What is this feature?**
A comprehensive data visualization dashboard showing study hours, accuracy, mock test score trends, and weak/strong topics.

**2. Why does the student need it?**
To track progress objectively. Feeling like you are studying hard is different from actually seeing 40 hours logged with an 85% accuracy rate.

**3. Where is it located?**
Analytics Hub (`#/analytics`).

**4. When should the student use it?**
Weekly, usually on a Sunday, to review the past week's performance.

**5. How does the student use it step by step?**
They open the page. They see a bar chart of study hours per day. They scroll down to see a radar chart of subject mastery. They check their Mock Test trend line (e.g., scores going from 150 -> 180 -> 210).

**6. What happens after every click?**
Hovering over charts reveals exact data points (e.g., "Tuesday: 6.5 Hours").

**7. What data is saved?**
Aggregated statistics from `state`.

**8. Which other features are connected to it?**
Dashboard, Mock Tests, Question Bank, Study Wrapped.

**9. How does it improve learning?**
Data-driven studying prevents students from spending 80% of their time on subjects they already know (a common trap). 

**10. Real Student Example**
A student thinks they are bad at Physics. They check Analytics and see their Physics accuracy is actually 75%, but their Chemistry accuracy is 40%. They immediately adjust their study plan to focus on Chemistry.

**11. What happens if they leave halfway?**
It's a read-only view.

**12. What happens when they return later?**
The charts update automatically based on new study data.

**13. What rewards or progress do they receive?**
No direct rewards, but psychological reinforcement of their hard work.

**14. Complete User Flow**
Opens Analytics -> Analyzes Charts -> Discovers Weakness -> Goes to Study Planner to fix it.

**PM Evaluation:**
* **Is it complete?** Basic charts exist.
* **What is missing?** Peer comparison (e.g., "You are in the top 10% of students aiming for IIT Bombay").
* **What can be improved?** Making the charts actionable (clicking a weak bar chart instantly launches a practice quiz for it).
* **Top EdTech Implementation:** Embibe provides terrifyingly deep analytics, including time wasted per question.
* **Unique LMSDoors Idea:** "AI Analytics Translation". Instead of just showing charts, the AI writes a personalized weekly report: "Hey Rahul, great job this week! I noticed you are spending too much time per question in Math. Let's work on speed."

---

## 18. AI Mentor (Tone & Personality)

**1. What is this feature?**
Not a single page, but a pervasive AI personality that guides the student across the app (in the Dashboard, Tutor, and Notifications).

**2. Why does the student need it?**
Studying online can feel lonely and robotic. A mentor provides emotional support and holds them accountable.

**3. Where is it located?**
Everywhere (Dashboard greetings, Tutor chat, Error popups).

**4. When should the student use it?**
It is passive; it interacts with the student automatically.

**5. How does the student use it step by step?**
They read its messages. For example, if they fail a Boss Challenge, the Mentor pops up: "Tough luck! But every failure is a stepping stone. Want to review the notes and try again?"

**6. What happens after every click?**
N/A.

**7. What data is saved?**
The Mentor adapts based on `state.onboarding` (e.g., Target Exam, Name).

**8. Which other features are connected to it?**
Dashboard, Analytics, Boss Challenge.

**9. How does it improve learning?**
Boosts morale and retention. A supportive system prevents churn.

**10. Real Student Example**
A student logs in after a 3-day break. Instead of a generic dashboard, the AI Mentor says: "Welcome back! Rest is just as important as studying. Let's ease back in with a quick 10-minute Flashcard session."

**11. What happens if they leave halfway?**
N/A.

**12. What happens when they return later?**
The AI greets them appropriately (e.g., "Good Evening").

**13. What rewards or progress do they receive?**
Emotional encouragement.

**14. Complete User Flow**
Always active.

**PM Evaluation:**
* **Is it complete?** The foundational UI hooks exist.
* **What is missing?** Let students choose their Mentor's personality (e.g., "Strict Coach", "Friendly Peer", "Socratic Philosopher").
* **What can be improved?** Adding generative voice so the mentor can actually speak to them.
* **Top EdTech Implementation:** Few platforms do this well. Duolingo's Duo the Owl is the closest, though mostly guilt-driven.
* **Unique LMSDoors Idea:** If the student's heartbeat/stress (via smartwatch integration in the future) or erratic clicking indicates frustration, the AI Mentor intervenes with a calming breathing exercise.

---

## 19. Goal Tracking (Target Score/Rank)

**1. What is this feature?**
A persistent display of the student's ultimate goal (e.g., "Target: IIT Bombay, Under 500 Rank").

**2. Why does the student need it?**
To keep their eyes on the prize. It anchors all their hard work to a tangible dream.

**3. Where is it located?**
Dashboard Header and Profile.

**4. When should the student use it?**
Set during onboarding, viewed daily.

**5. How does the student use it step by step?**
They see it on their dashboard. As their Mock Test scores improve, a progress bar fills up towards their Target Score.

**6. What happens after every click?**
Clicking it might open the College Predictor.

**7. What data is saved?**
`state.onboarding.targetRank` and `targetCollege`.

**8. Which other features are connected to it?**
College Explorer, Analytics, Onboarding.

**9. How does it improve learning?**
Provides intrinsic motivation.

**10. Real Student Example**
A student wants to get into MIT via the SAT. Their dashboard says "Target: 1550+". Their current mock average is 1420. The gap is clearly visible, driving them to study.

**11. What happens if they leave halfway?**
N/A.

**12. What happens when they return later?**
N/A.

**13. What rewards or progress do they receive?**
Reaching the target in a Mock Test triggers a massive celebration animation.

**14. Complete User Flow**
Sets Goal in Onboarding -> Sees Daily Reminder -> Takes Mocks -> Progress Bar fills -> Goal Achieved.

**PM Evaluation:**
* **Is it complete?** Yes, it is integrated into the dashboard.
* **What is missing?** Dynamic adjustment. If a student consistently scores 200 points below target, the AI should suggest adjusting the goal or intensifying the study plan.
* **What can be improved?** Visualizing the goal (e.g., showing a picture of the target college campus).
* **Top EdTech Implementation:** CollegeVine is excellent at mapping current stats to target college admission probabilities.
* **Unique LMSDoors Idea:** "Dream College Wallpaper". The background of their dashboard dynamically changes to high-res images of their target college campus.

---

## 20. College Explorer & Predictor

**1. What is this feature?**
A tool where students input their current/expected rank or score to see which colleges they can get into.

**2. Why does the student need it?**
To translate arbitrary scores into real-world outcomes. "Is 180 in JEE Main good?" -> "Yes, it gets you into NIT Warangal."

**3. Where is it located?**
Colleges Hub (`#/colleges`) and Predictors (`#/predictors`).

**4. When should the student use it?**
After a major mock test, or during counselling season.

**5. How does the student use it step by step?**
They enter their category (General, OBC, NRI), exam, and expected score. They click "Predict".

**6. What happens after every click?**
A list of colleges generates, categorized as "Ambitious", "Match", and "Safe".

**7. What data is saved?**
Search queries can be saved to their profile.

**8. Which other features are connected to it?**
Goal Tracking, DASA/CIWG Hub.

**9. How does it improve learning?**
Provides a reality check. If their dream college is in the "Ambitious" tier, they know they need to work harder.

**10. Real Student Example**
An NRI student uses the Predictor under the DASA quota. They input an SAT score of 1350 (or equivalent JEE percentile). The tool shows them they have a 90% chance for NIT Surathkal (Safe), but a 20% chance for NIT Trichy (Ambitious).

**11. What happens if they leave halfway?**
Predictions are stateless.

**12. What happens when they return later?**
They can run a new prediction.

**13. What rewards or progress do they receive?**
Clarity and peace of mind.

**14. Complete User Flow**
Opens Predictor -> Inputs Data -> Views College List -> Clicks College for Details -> Saves College to Profile.

**PM Evaluation:**
* **Is it complete?** The UI is present.
* **What is missing?** A massive backend database of historical cutoffs to make the predictions actually accurate.
* **What can be improved?** Adding virtual campus tours to the College Detail pages.
* **Top EdTech Implementation:** Shiksha and Collegedunia have massive databases, but terrible, ad-filled UX. LMSDoors offers a clean, premium alternative.
* **Unique LMSDoors Idea:** "Path to Admission". If a college is "Ambitious", the app generates a specific 30-day study plan designed specifically to bridge the 20-mark gap needed for that exact college.

---

## 21. DASA/CIWG & International Hubs

**1. What is this feature?**
Dedicated information and guidance hubs for Non-Resident Indians (NRIs) applying to Indian engineering colleges via supernumerary quotas.

**2. Why does the student need it?**
The DASA/CIWG process is incredibly confusing, bureaucratic, and stressful for expat parents and students. 

**3. Where is it located?**
Admissions Hub (`#/admissions`), DASA (`#/dasa`), CIWG (`#/ciwg`).

**4. When should the student use it?**
When trying to understand eligibility, fee structures, and document requirements.

**5. How does the student use it step by step?**
They open the DASA hub. They read the eligibility criteria. They check the seat matrix for top NITs. They use the built-in document checklist.

**6. What happens after every click?**
Checking off documents updates a progress bar (e.g., "3/6 Documents Ready").

**7. What data is saved?**
Document checklist state.

**8. Which other features are connected to it?**
College Predictor (which filters by DASA quota).

**9. How does it improve learning?**
Reduces administrative anxiety so the student can focus purely on studying.

**10. Real Student Example**
A student in Oman wants to apply via CIWG. They check the hub, realize they need a specific company work certificate from their parent, and tell their parent 3 months in advance, avoiding a last-minute crisis.

**11. What happens if they leave halfway?**
Checklist progress is saved.

**12. What happens when they return later?**
They can continue gathering documents.

**13. What rewards or progress do they receive?**
"Application Ready" status.

**14. Complete User Flow**
Opens Hub -> Reads Rules -> Uses Checklist -> Uses Predictor.

**PM Evaluation:**
* **Is it complete?** Yes, it serves a highly specific, lucrative niche perfectly.
* **What is missing?** A direct "Book a Consultation" button to speak with a human DASA expert.
* **What can be improved?** Auto-updating the seat matrix data dynamically from the official DASA website.
* **Top EdTech Implementation:** Very few mainstream Indian EdTechs focus on DASA/CIWG. This is a massive competitive moat for LMSDoors.
* **Unique LMSDoors Idea:** "DASA Deadline AI". The AI tracks official DASA announcements and sends push notifications (e.g., "Round 1 Choice Filling opens tomorrow!").


## 22. Community & Leaderboard

**1. What is this feature?**
A social space for students to discuss doubts, share strategies, and compete globally.

**2. Why does the student need it?**
Peer learning is incredibly effective. Competition drives engagement.

**3. Where is it located?**
Community Hub (`#/community`) and Leaderboard (`#/leaderboard`).

**4. When should the student use it?**
When taking breaks, or when they want to see where they stand globally.

**5. How does the student use it step by step?**
They open the Leaderboard. They see their rank (e.g., #45) based on Weekly XP. They switch to the Community tab to answer a peer's Physics doubt.

**6. What happens after every click?**
Answering a doubt correctly (marked by the poster) awards community XP.

**7. What data is saved?**
Forum posts, replies, and global XP rankings.

**8. Which other features are connected to it?**
XP & Levels.

**9. How does it improve learning?**
Teaching someone else is the highest form of mastery (Feynman Technique).

**10. Real Student Example**
A student is tired of studying. They open the Leaderboard and see they are 50 XP behind the #1 spot. They immediately go do a Boss Challenge just to take the #1 spot before midnight.

**11. What happens if they leave halfway?**
N/A.

**12. What happens when they return later?**
The leaderboard resets weekly.

**13. What rewards or progress do they receive?**
Social clout and unique profile badges (e.g., "Top 10 Finisher").

**14. Complete User Flow**
Opens Leaderboard -> Checks Rank -> Studies to gain XP -> Rank Updates.

**PM Evaluation:**
* **Is it complete?** The Leaderboard UI is built. The Community forum needs real backend integration.
* **What is missing?** "Study Groups" or "Clans" where 5 students can pool their XP together.
* **What can be improved?** Strict moderation for the community to prevent toxicity.
* **Top EdTech Implementation:** Brainly does peer-to-peer Q&A perfectly.
* **Unique LMSDoors Idea:** "Bounty System". If a student is stuck on a hard math problem, they can offer 500 of their own XP as a bounty to whoever solves it first.

---

## 23. XP, Levels, & Achievements

**1. What is this feature?**
The core gamification engine powering LMSDoors. Everything a student does earns Experience Points (XP).

**2. Why does the student need it?**
To convert invisible mental effort into visible, tangible progress.

**3. Where is it located?**
Visible globally in the top navigation bar, detailed in the Gamification Hub (`#/progress`) and Achievements (`#/achievements`).

**4. When should the student use it?**
It is passive. They experience it constantly.

**5. How does the student use it step by step?**
They read a chapter. A popup appears: "+50 XP". Their progress bar at the top of the screen fills up. When it hits 100%, they level up with a huge animation.

**6. What happens after every click?**
Milestones trigger Badge unlocks (e.g., "Night Owl" badge for studying at 2 AM).

**7. What data is saved?**
`state.xp`, `state.level`, `state.badges`.

**8. Which other features are connected to it?**
Every feature on the platform.

**9. How does it improve learning?**
By making studying actually fun and rewarding in the short term.

**10. Real Student Example**
A student doesn't want to study, but they realize they are only 10 XP away from Level 5. They do a quick 5-minute flashcard review just to level up, inadvertently learning something.

**11. What happens if they leave halfway?**
XP is saved persistently.

**12. What happens when they return later?**
Their level remains.

**13. What rewards or progress do they receive?**
Levels, Badges, and potentially unlocking Premium features for free if they reach very high levels.

**14. Complete User Flow**
Study -> Gain XP -> Level Up -> Earn Badge.

**PM Evaluation:**
* **Is it complete?** Yes, the XP engine is robust and hooked into the UI.
* **What is missing?** An XP store.
* **What can be improved?** Letting students spend XP to customize their profile avatar or AI Mentor's appearance.
* **Top EdTech Implementation:** Codecademy and Duolingo are masters of this.
* **Unique LMSDoors Idea:** "XP Wagers". Before taking a mock test, the student wagers 1000 XP that they will score above 80%. If they do, they win 2000 XP. If they fail, they lose the wager.

---

## 24. Study Wrapped

**1. What is this feature?**
A Spotify-Wrapped style presentation of the student's learning statistics over a specific period (monthly or yearly).

**2. Why does the student need it?**
To celebrate their hard work. Exam prep is a grind; this provides a moment of reflection and pride.

**3. Where is it located?**
Wrapped Hub (`#/wrapped`).

**4. When should the student use it?**
At the end of every month, or right before the final exam.

**5. How does the student use it step by step?**
They click the notification. A full-screen, highly animated slideshow plays. "You spent 120 hours studying this month!" -> "Your top subject was Physics!" -> "You defeated 5 Bosses!"

**6. What happens after every click?**
They tap to advance to the next slide, eventually getting a shareable summary image.

**7. What data is saved?**
It pulls from existing analytics and gamification data.

**8. Which other features are connected to it?**
Analytics, XP Engine.

**9. How does it improve learning?**
Massive boost to morale and self-efficacy.

**10. Real Student Example**
In December, a student watches their yearly wrapped. They see they solved 5,000 questions. They share the summary image on Instagram, feeling proud of their dedication.

**11. What happens if they leave halfway?**
They can replay it anytime.

**12. What happens when they return later?**
It waits for them.

**13. What rewards or progress do they receive?**
A unique "Wrapped Completed" badge.

**14. Complete User Flow**
Gets Notification -> Watches Slideshow -> Shares Image to Social Media.

**PM Evaluation:**
* **Is it complete?** The UI is gorgeous and highly interactive.
* **What is missing?** Native sharing buttons for WhatsApp and Instagram.
* **What can be improved?** Adding background music to the slides for emotional impact.
* **Top EdTech Implementation:** Very few EdTechs do this. Duolingo does an annual review.
* **Unique LMSDoors Idea:** "Letter to Future Self". At the end of the Wrapped, they type a short message. It is emailed to them on the morning of their actual exam.

---

## 25. Profile & Settings

**1. What is this feature?**
Standard user management allowing students to update their details, subscription, and app preferences.

**2. Why does the student need it?**
To manage their account, change their target exam if they pivot, or upgrade to Premium.

**3. Where is it located?**
Profile (`#/profile`) and Settings (`#/settings`).

**4. When should the student use it?**
Rarely, unless updating subscription or fixing incorrect onboarding data.

**5. How does the student use it step by step?**
They navigate from the top right avatar menu. They can toggle Dark/Light mode, manage notifications, or hit "Upgrade to Premium Pro".

**6. What happens after every click?**
Changes are saved to `localStorage` or backend.

**7. What data is saved?**
User preferences (Theme, Notification toggles).

**8. Which other features are connected to it?**
Onboarding (can be re-triggered or edited here), Global UI (theme).

**9. How does it improve learning?**
Provides accessibility (e.g., Dark mode reduces eye strain during late-night study).

**10. Real Student Example**
A student decides to switch from JEE to SAT preparation. They go to Settings, change their Target Exam, and the entire app's content pivots to SAT material.

**11. What happens if they leave halfway?**
Changes must be explicitly saved.

**12. What happens when they return later?**
Preferences persist.

**13. What rewards or progress do they receive?**
N/A.

**14. Complete User Flow**
Avatar Menu -> Settings -> Toggles Switch -> Saves.

**PM Evaluation:**
* **Is it complete?** Basic layout exists.
* **What is missing?** Parental controls/Parent Dashboard link.
* **What can be improved?** Clearer tier comparisons for the Premium upgrade page.
* **Top EdTech Implementation:** Standard SaaS implementations.
* **Unique LMSDoors Idea:** "Parent Mode Toggle". Allows a parent to log in and see a simplified, non-stressful version of the Analytics page to check on their child without hovering over them.

---

# Final Product Verdict

LMSDoors has achieved an incredibly high baseline of UI/UX quality. The architecture—combining gamification (XP, Boss Battles), rigorous academic tools (Mock Tests, Flashcards), and AI personalization (Tutor, Mentor)—makes it **significantly more engaging than traditional Indian EdTech platforms like Byjus or Vedantu**.

**The core differentiator is the "Vibe".** It does not feel like a boring school portal; it feels like a premium SaaS product mixed with a high-end video game. 

To take it to the next level (V3.0), the platform simply needs a robust, real-time backend database to store the state, and true LLM integration for the AI Tutor to fulfill the promises the frontend is currently making.

