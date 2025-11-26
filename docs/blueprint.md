# BrahmaSetu App: Phased Development Blueprint

This document outlines a phased approach to building the BrahmaSetu application. Each phase represents a set of related features that build upon the previous one.

---

### **Phase 1: Foundation & Core User Experience**

**Goal:** Establish the app's foundational structure, including user onboarding, core navigation, and basic user profile display. This phase sets the stage for all future development.

**Status: Largely Complete.**

#### **1.1. Interface & UI:**
-   **Onboarding Flow:** A multi-step process to capture essential user data.
    -   Step 1: Language Selection.
    -   Step 2: Tridosha Assessment (Dosha Quiz).
    -   Step 3: Sankalpa (Intention) Setup.
    -   Step 4: Preferred Guidance Style.
    -   Step 5: Completion screen summarizing inputs.
-   **Authentication:** A simple entry point for users to sign in or continue as a guest.
-   **Main Layout:** A clean, mobile-first layout using a bottom navigation bar.
-   **Bottom Navigation:**
    -   Five core modules: Knowledge, Shastra, Psychology, Ayurveda, Science.
    -   A "More" tab to access secondary screens like Home and Profile.
-   **Home Page (`/home`):** A central dashboard concept (currently shows module links).
-   **Profile Page (`/profile`):** Displays user's name, avatar, Sankalpa, and visualizations for Dosha and Guna profiles.
-   **Module Pages:** Placeholder pages for each of the five core modules.

#### **1.2. Functions & Logic:**
-   Client-side state management for the onboarding flow.
-   Navigation between pages using Next.js App Router.
-   Static data for the Dosha quiz questions and options.
-   Display of mock data for charts on the profile page.

#### **1.3. Libraries & Datasets:**
-   **Libraries:** Next.js, React, TypeScript, Tailwind CSS, ShadCN/UI, Lucide React, Recharts, Framer Motion.
-   **Datasets:** Static JSON for quiz questions within the component.

---

### **Phase 2: Voice Diagnostic & The Knowledge Module**

**Goal:** Implement the core AI-driven diagnostic tool and build out the first content-rich module, "Knowledge."

#### **2.1. Interface & UI:**
-   **Voice Diagnostic (`/record`):**
    -   A simple, intuitive interface for recording audio.
    -   Clear states for `idle`, `recording`, and `processing`.
    -   A results page (`/record/results`) to beautifully display the AI-generated analysis, including Dosha imbalance, mind analysis, and a personalized ritual.
-   **Knowledge Module (`/library`):**
    -   Rename "Library" to "Knowledge".
    -   Display "Wisdom of the Day" as a prominent card.
    -   Create a list of interactive articles (initially from a static dataset).
    -   Implement a detail view to read a full article.
    -   Search functionality to filter articles.

#### **2.2. Functions & Logic:**
-   **AI Flow (Voice):**
    -   Implement `analyzeVoice` Genkit flow (`/src/ai/flows/voice-diagnostic-analysis.ts`).
    -   Input: User's voice recording (as a data URI).
    -   Output: A structured JSON object containing `doshaImbalance`, `mindAnalysis`, `vedanticInsight`, and `personalizedRitual`.
    -   The front-end will capture microphone audio, convert it to a data URI, and send it to the Next.js server action that invokes the Genkit flow.
-   **Content Management (Knowledge):**
    -   Create a JSON file (`src/lib/data/knowledge.json`) to act as a simple database for articles and wisdom quotes.
    -   Logic to fetch and display a random "Wisdom of the Day" quote.
    -   Logic to list and filter articles based on search input.

#### **2.3. Libraries & Datasets:**
-   **Libraries:** Genkit (`@genkit-ai/google-genai`), Zod (for schema validation).
-   **Datasets:** A new `knowledge.json` file containing articles and quotes. (e.g., `{ "wisdomQuotes": [...], "articles": [...] }`).

---

### **Phase 3: Shastra & Psychology Modules**

**Goal:** Introduce practical applications of sacred texts and tools for mental self-awareness.

#### **3.1. Interface & UI:**
-   **Shastra Module (`/shastra`):**
    -   A searchable/filterable library of Shlokas and Mantras.
    -   A detail view for each Shloka showing the text, transliteration, translation, and a "Guided Chanting" button.
    -   The "Guided Chanting" interface will include an audio player and synchronized text highlighting.
-   **Psychology Module (`/psychology`):**
    -   **Mind-Pattern Journal:** A simple page with a `Textarea` for users to write journal entries.
    -   An "Analyze Entry" button to trigger AI analysis.
    -   Display of AI-identified `vritti` patterns below the entry.
    -   **Emotional State Tracker:** A simple component (perhaps on this page or the home page) for users to log their mood.

#### **3.2. Functions & Logic:**
-   **AI Flow (Shastra Pronunciation - Future Scope):** An advanced flow to analyze user's chanted audio and provide feedback. (For now, we will focus on providing pre-recorded audio).
-   **AI Flow (Mind-Pattern Journal):**
    -   A new Genkit flow, `analyzeJournalEntry`.
    -   Input: A string of text from the user's journal.
    -   Output: A list of identified recurring thought patterns (vrittis).
-   **Content Management (Shastra):**
    -   Create a `shastras.json` file to store Shlokas, their meanings, and links to audio files.
-   **State Management:** Store journal entries and mood history in the user's profile (requires database setup in a later phase).

#### **3.3. Libraries & Datasets:**
-   **Libraries:** (Potentially an audio player library if needed).
-   **Datasets:** `shastras.json` file. `psychology.json` for any static content or guidance.

---

### **Phase 4: Ayurveda & Science Modules + User Persistence**

**Goal:** Provide personalized lifestyle recommendations and scientific validation, and implement Firebase to save user data.

#### **4.1. Interface & UI:**
-   **Ayurveda Module (`/ayurveda`):**
    -   Display the user's Dosha Profile (from onboarding).
    -   A section for "Today's Personalized Rituals" generated by AI.
    -   A library of Ayurvedic recipes and herbs, filterable by Dosha.
-   **Science Module (`/science`):**
    -   A curated list of articles and studies connecting ancient practices to modern science.
    -   A "Science Behind the Practice" section within other modules (e.g., a link next to a meditation technique).
-   **User Profile (`/profile`):**
    -   Show saved rituals, mantras, and articles.
    -   Display progress charts based on journal entries and mood logs.

#### **4.2. Functions & Logic:**
-   **Firebase Integration:**
    -   Set up Firebase Authentication (Google, Email).
    -   Set up Firestore database to store user profiles, including onboarding results, journal entries, saved items, and progress.
    -   Create security rules to ensure users can only access their own data.
-   **AI Flow (Personalized Rituals):**
    -   Implement the `personalizedRitual` Genkit flow (`/src/ai/flows/personalized-ritual-generation.ts`).
    -   Input: User's Dosha, Sankalpa, and recent stress/mood indicators.
    -   Output: A list of tailored ritual steps (diet, exercise, self-care).
-   **Data Fetching:** Convert pages to fetch data from Firestore instead of mock data or local JSON files.

#### **4.3. Libraries & Datasets:**
-   **Libraries:** `firebase` (for client-side auth and Firestore).
-   **Datasets:** `ayurveda.json` (recipes, herbs), `science.json` (articles, studies).
-   **Backend:** `backend.json` and `firestore.rules` for Firebase configuration.

---

This phased approach provides a clear roadmap. Please let me know if this blueprint aligns with your vision, and we can begin with the next steps.