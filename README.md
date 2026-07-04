# Aetheris — Premium AI Travel Planner

Aetheris is a commercial-grade, luxury-themed AI Travel Planner built with React, Vite, TypeScript, Tailwind CSS, and Google Gemini. 

Crafted with premium typography principles inspired by Airbnb, Linear, and luxury magazines, it offers a fully responsive dark-mode portal that curates customizable itineraries, maps locations, spotlights traditional craft cultures, and narrates stories aloud.

---

## 💎 Features

- **Luxury Black Aesthetic:** Harmonious dark palette (`#090B10`), editorial serif header layouts (Cormorant Garamond), custom scrollbars, and fine-tuned glassmorphic structures.
- **AI-Powered Synthesis:** Generates chronological, detailed itineraries via Google Gemini API with validation backed by strict Zod schema checking.
- **Fail-Safe Offline Mode:** Operates out-of-the-box even without an API key! If the user does not provide a key, the system triggers pre-designed high-fidelity itineraries for Kyoto, Paris, and Rome, or procedurally compiles rich mock data dynamically for other queries.
- **Tactical Map Board:** Leaflet and OpenStreetMap rendering styled in a dark monochrome overlay via CSS filters, tracing daily coordinates with custom gold SVG pins and route polylines.
- **Text-to-Speech Narration (Story Mode):** An immersive reading portal equipped with voice controls (speed variations, voice selections) reading historical lore, cuisine traditions, and cultural legends aloud using the Web Speech API.
- **Production-Ready Utilities:** Print-formatted stylesheets to compile clean, physical travel guides and PDFs. Settings modal for local storage state persistence.

---

## 🛠️ Technology Stack

- **Framework:** React 18
- **Bundler:** Vite + TypeScript
- **Styling:** Tailwind CSS v4, Framer Motion (micro-interactions and transitions)
- **Navigation:** React Router Dom
- **Mapping:** Leaflet + OpenStreetMap
- **Forms & Validation:** React Hook Form + Zod
- **API Core:** Google Gemini SDK (`@google/generative-ai`)
- **Status Updates:** React Hot Toast
- **State Caching:** TanStack React Query v5

---

## 🚀 Getting Started

### 1. Installation
Clone the project and install the dependencies:
```bash
npm install
```

### 2. Configure Environment (Optional)
Create a `.env` file at the root or save your key directly inside the app's **Preferences** menu:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Run Locally
Launch the local Vite development server:
```bash
npm run dev
```

### 4. Build and Preview
Compile the production bundle and preview it locally:
```bash
npm run build
npm run preview
```

---

## 📖 How to Test the Premium Features

1. **Test live Gemini generation:**
   - Click the gear icon at the top right of the navigation bar to open **Preferences**.
   - Input your Gemini API key and click **Save API Key**.
   - Run a search for any custom city (e.g. "Tokyo", "Cairo", "Machu Picchu") to watch the AI compile real-time, validated itineraries.
2. **Test pre-curated offline generation:**
   - Clear your API key in the Preferences modal.
   - Enter "Kyoto", "Paris", or "Rome" in the search box.
   - Press **Begin Journey** to load curated offline chronicles instantly.
3. **Listen to Story Mode:**
   - Open any travel chronicle and click the gold **Story Mode** button.
   - Click **Play** on the floating media bar to hear the narrative read aloud. Customize voice speeds or speech engines directly in the player.
4. **Compile to PDF/Print:**
   - On the Result page, click the **Print** button to trigger the browser's printing wizard. The document utilizes special `@media print` rules, formatting columns and hiding navigation blocks for a publication-grade physical guide.
