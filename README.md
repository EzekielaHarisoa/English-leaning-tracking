# English Learning Tracker

**A personal offline-first application for learning, organizing, reviewing, and tracking English progress.**

## About the Project

English Learning Tracker is a personal web application designed to help organize and improve English learning through a structured daily learning and weekly review process.

The application allows users to record new vocabulary, idioms, phrasal verbs, and grammar rules, then review and evaluate their knowledge every week.

Its main objective is to make English learning more organized, consistent, and measurable.

**Core learning cycle:**

`Learn → Record → Review → Evaluate`

## Features

### 1. Dashboard
- Daily learning summary.
- Number of items learned.
- Learning statistics by category.
- Recently added items.
- Weekly review reminder.

### 2. Daily Learning

Organize learning materials into four categories:

| Category | Description |
|---|---|
| Vocabulary | Words, definitions, synonyms, examples, and translations. |
| Idioms | Expressions, meanings, explanations, and examples. |
| Phrasal Verbs | Phrasal verbs, multiple meanings, and contextual examples. |
| Grammar | Grammar topics, rules, explanations, and examples. |

Additional features:
- Add new learning items.
- Edit existing items.
- Delete items.
- Add personal notes.
- Record learning dates.

### 3. My Library
- Browse all recorded learning materials.
- Search by word or expression.
- Filter by category.
- Filter by date.
- Filter by mastery status.

### 4. Weekly Review

A complete review session organized into six phases:

1. **Weekly Overview:** Summary of the week's learning activities.
2. **Vocabulary Review:** Definition recall, word identification, and sentence construction.
3. **Idioms & Phrasal Verbs Review:** Meaning recall, contextual exercises, and sentence completion.
4. **Grammar Review:** Rule recall, multiple-choice questions, error correction, and sentence construction.
5. **Knowledge Test:** A mixed assessment covering all four categories.
6. **Final Assessment:** Results, mastery evaluation, and items requiring more practice.

Review sessions can be resumed if interrupted.

### 5. Hybrid Exercise Correction

The application uses two correction approaches:

- Automatic correction for multiple-choice questions and structured exercises.
- Self-assessment for open-ended answers and personal sentence construction.

### 6. My Progress
- Total learning items.
- Progress by category.
- Weekly review scores.
- Learning history.
- Mastered items.
- Items requiring more practice.

### 7. Settings & Data Management
- Export learning data as JSON.
- Import JSON backups.
- Manage application preferences.

## Offline-First Architecture

English Learning Tracker is designed to work without a permanent Internet connection.

It uses:
- **IndexedDB** for local data persistence.
- **Dexie.js** to simplify IndexedDB operations.
- **Service Worker** to cache application resources.
- **PWA** to support installation on desktop devices.

All essential learning features are intended to remain available offline after the initial application load.

No backend, remote database, or external API is required in the initial version.

**Note:** Clearing browser data may remove locally stored information. Regular JSON backups are recommended.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| JavaScript (JSX) | Application logic |
| Vite | Development and build tool |
| Tailwind CSS v4 | Styling |
| React Router | Navigation |
| IndexedDB | Local database |
| Dexie.js | Database management |
| Lucide React | Icons |
| Service Worker | Offline caching |
| PWA | Installable application |

## Project Structure

```text
english-learning-tracker/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── dashboard/
│   │   ├── learning/
│   │   ├── review/
│   │   └── library/
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── DailyLearning.jsx
│   │   ├── WeeklyReview.jsx
│   │   ├── MyLibrary.jsx
│   │   ├── MyProgress.jsx
│   │   └── Settings.jsx
│   │
│   ├── services/
│   ├── database/
│   ├── hooks/
│   ├── utils/
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
└── README.md
```

*The structure may evolve during development.*

## Installation

### Prerequisites

- Node.js
- npm

### 1. Clone the repository

```bash
git clone https://github.com/EzekielaHarisoa/English-leaning-tracking.git
```

### 2. Enter the project directory

```bash
cd english-learning-tracker
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Production Build

To generate the production version:

```bash
npm run build
```

The optimized application files will be generated in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Data Storage

All learning records are stored locally using IndexedDB.

The application maintains:
- Learning items.
- Review sessions.
- Exercise answers.
- Review results.
- Learning progress.

Data remains on the user's device and is not automatically synchronized with a remote server.

## Future Improvements

Potential future enhancements include:

- Spaced Repetition System (SRS).
- Interactive flashcards.
- Daily learning goals.
- AI-assisted explanations and examples.
- AI-assisted correction.
- Cross-device synchronization.
- Optional cloud backup.

These improvements are not part of the initial offline-first version.

## Project Status

**Development in progress.**

The application is being developed progressively, with a focus on usability, offline functionality, data persistence, and maintainable code.

## License

Personal learning project. License to be defined.