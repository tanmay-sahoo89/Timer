# SYNAPSE SHOWDOWN - AIML Quiz Championship Timer

A professional editable countdown timer application built for the **AIML Quiz Championship**. Where intelligence meets competition.

![React](https://img.shields.io/badge/React-18.3.1-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.1.12-purple?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4.1-06B6D4?logo=tailwindcss)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [Available Scripts](#available-scripts)
- [Configuration Files](#configuration-files)
- [Development](#development)

## 🎯 Overview

SYNAPSE SHOWDOWN is a professional countdown timer application designed for managing time during the AIML Quiz Championship. Users can set custom durations and monitor countdown progress with a sleek neon cyan and purple theme, glassmorphism effects, and an intuitive interface.

**Event Details:**

- **Date**: 20th February 2026
- **Time**: 2:30 PM – 5:10 PM
- **Venue**: 4215 Seminar Hall
- **Type**: AIML Quiz Championship

## ✨ Features

- **EDIT Button**: Set custom timer duration in MM:SS format via modal dialog
- **Countdown Timer**: Count DOWN from user-set duration to 00:00
- **Input Validation**: Seconds must be 0-59, prevents invalid time entries
- **Start/Pause Controls**: Begin countdown, pause, and resume from any point
- **Reset Functionality**: Return timer to original set duration instantly
- **Auto-Stop**: Timer automatically stops when reaching 00:00
- **Progress Bar**: Visual representation of countdown with cyan-to-purple gradient
- **Dynamic Progress**: Progress bar fills as time counts down to completion
- **Animated Background**: Beautiful neon cyan and purple gradient effects
- **Responsive Design**: Works seamlessly on all screen sizes and devices
- **Neon Theme**: Modern cyan and purple color scheme with glassmorphism
- **Real-time Updates**: Second-by-second countdown with smooth transitions
- **Modal Editor**: User-friendly timer setting interface with error handling

## 🛠 Tech Stack

### Frontend Framework

- **React** (18.3.1) - UI library for building interactive components
- **TypeScript** (5.5.3) - Type-safe JavaScript development

### Build & Development Tools

- **Vite** (7.1.12) - Lightning-fast build tool and development server
- **@vitejs/plugin-react** (4.3.1) - React plugin for Vite

### Styling

- **Tailwind CSS** (3.4.1) - Utility-first CSS framework
- **PostCSS** (8.4.35) - CSS transformation tool
- **Autoprefixer** (10.4.18) - Vendor prefix management

### UI Components & Icons

- **Lucide React** (0.344.0) - Beautiful, consistent icon library
  - Used icons: `Play`, `Pause`, `RotateCcw`, `Zap`, `Settings`

### Backend & Database

- **Supabase** (2.57.4) - Open-source Firebase alternative for backend services

### Code Quality

- **ESLint** (9.9.1) - JavaScript linter for code quality
  - @eslint/js
  - eslint-plugin-react-hooks
  - eslint-plugin-react-refresh
  - typescript-eslint
- **globals** (15.9.0) - Global variables for ESLint

### Color Scheme (AIML Neon Theme)

- **Primary Cyan**: #06b6d4 - Main accent color for titles and highlights
- **Secondary Purple**: #a855f7 - Alternative accent for secondary elements
- **Light Cyan**: #22d3ee - Bright highlights and secondary text
- **Light Purple**: #c084fc - Light purple accents
- **Dark Background**: #0f172a (slate-950) - Primary background color

## 📁 Project Structure

```
SYNAPSE SHOWDOWN/
├── src/
│   ├── App.tsx              # Main editable timer component with modal editor
│   ├── main.tsx             # React entry point
│   ├── index.css            # Global styles
│   └── vite-env.d.ts        # Vite environment type definitions
├── index.html               # HTML entry point
├── package.json             # Project dependencies and scripts
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
├── tsconfig.json            # TypeScript configuration
├── tsconfig.app.json        # TypeScript app-specific configuration
├── tsconfig.node.json       # TypeScript Node.js configuration
├── eslint.config.js         # ESLint configuration
└── README.md                # This file
```

## 🚀 Installation

### Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn package manager

### Steps

1. **Clone the repository** (if applicable)

   ```bash
   git clone <repository-url>
   cd "Tech Canvas Event Timer"
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173` (or the port shown in your terminal).

## 💻 Usage

### Setting the Timer Duration

1. Click the **EDIT** button to open the timer duration editor
2. Enter desired minutes and seconds (MM:SS format)
   - Example: 5 minutes 30 seconds
   - Validation: Seconds must be 0-59, total time cannot be 00:00
3. Click **CONFIRM** to save the duration or **CANCEL** to dismiss
4. Timer display updates to show your set duration

### Starting the Countdown

1. With a duration set, click the **START** button to begin countdown
2. The timer will count DOWN from your set duration to 00:00
3. Watch the progress bar fill as time counts down to completion
4. The progress bar shows visual countdown progress

### Controlling the Timer

- **EDIT Button**: Set or change timer duration (disabled while running)
- **START Button**: Begins countdown from set duration or resumes from paused state
- **PAUSE Button** (appears when running): Pauses countdown at current time
- **RESET Button**: Returns timer to originally set duration and stops countdown

### Timer Completion

1. When countdown reaches 00:00, timer automatically stops
2. Progress bar fills completely (100%)
3. You can then:
   - Click EDIT to set a new duration
   - Click START to restart from the same duration
   - Click RESET to return to the original set time

### Visual Feedback

- The progress bar uses a cyan-to-purple gradient that fills as time counts down
- Glow effects around the timer card in cyan and purple neon colors
- Animated background circles with pulsing cyan and purple animations
- Real-time display of remaining minutes and seconds in large, bold cyan text
- Modal editor with input validation and error messages
- Lap history is displayed with clear labeling and times

## 📜 Available Scripts

```json
{
  "dev": "vite", // Start development server
  "build": "vite build", // Build for production
  "lint": "eslint .", // Run ESLint to check code quality
  "preview": "vite preview", // Preview production build locally
  "typecheck": "tsc --noEmit -p tsconfig.app.json" // Type check without emitting
}
```

### Command Examples

**Development**

```bash
npm run dev
```

**Build for Production**

```bash
npm run build
```

**Check Code Quality**

```bash
npm run lint
```

**Type Check**

```bash
npm run typecheck
```

**Preview Production Build**

```bash
npm run preview
```

## ⚙️ Configuration Files

### `vite.config.ts`

Configures Vite with React plugin and optimizes dependencies for Lucide React icons.

### `tailwind.config.js`

Tailwind CSS configuration with content paths for styling all React components and HTML files.

### `postcss.config.js`

PostCSS configuration with Tailwind CSS and Autoprefixer plugins.

### `tsconfig.json` & `tsconfig.app.json`

TypeScript compiler configurations for strict type checking and modern JavaScript support.

### `eslint.config.js`

ESLint configuration for code quality and React best practices enforcement.

## 🔧 Development

### Code Style

- Code is linted using ESLint with React hooks and refresh plugins
- TypeScript strict mode is enforced
- Tailwind CSS utility classes are used for styling
- Cyan and purple neon color scheme throughout

### Key Components

#### App Component (`src/App.tsx`)

The main component that handles:

- Timer state management using `useState` (duration, remaining time, running state)
- Modal state for the timer duration editor
- Input validation for timer settings (0-59 seconds, unlimited minutes)
- Interval management with `useRef` and `useEffect`
- UI rendering with cyan/purple gradients and neon effects
- Start/Pause/Reset button handlers
- Edit modal open/close/confirm handlers
- Progress calculation for visual countdown feedback

#### State Variables

```typescript
const [setDuration, setSetDuration] = useState<number>(0); // Total seconds to count down
const [remaining, setRemaining] = useState<number>(0); // Current remaining seconds
const [isRunning, setIsRunning] = useState<boolean>(false); // Running state
const [showEditModal, setShowEditModal] = useState<boolean>(false); // Modal visibility
const [editMinutes, setEditMinutes] = useState<string>(""); // Input field: minutes
const [editSeconds, setEditSeconds] = useState<string>(""); // Input field: seconds
const [editError, setEditError] = useState<string>(""); // Input validation error
const intervalRef = useRef<NodeJS.Timeout | null>(null); // Interval reference
```

#### Key Functions

- `validateTimerInput()`: Validates user input (seconds 0-59, non-zero total)
- `calculateProgress()`: Calculates progress bar percentage for countdown
- `handleOpenEdit()`: Opens modal with pre-filled current duration
- `handleConfirmEdit()`: Validates and saves custom timer duration
- `handleStart()`: Begins countdown from set or remaining duration
- `handlePause()`: Pauses countdown while preserving remaining time
- `handleReset()`: Returns timer to originally set duration

#### Styling

- Uses Tailwind CSS utility classes with cyan (06b6d4) and purple (a855f7) colors
- Implements glassmorphism with `backdrop-blur-xl` and semi-transparent backgrounds
- Features cyan-to-purple CSS gradients for title and progress bar
- Modal overlay with backdrop blur for modern UI
- Custom animations for pulsing neon effects
- Smooth transitions for all interactive elements

### Timer Logic

- Manages set duration (user-defined) and remaining countdown time
- Decrements remaining time every 1000ms (1 second) when running
- Automatically stops when reaching 00:00
- Progress bar fills from 0% (at duration) to 100% (at 00:00)
- User can edit duration before starting countdown
- User can pause and resume countdown from paused state
- Reset returns to the previously set duration
- Proper interval cleanup prevents memory leaks on unmount

## 📦 Dependencies Summary

| Package      | Version | Purpose                        |
| ------------ | ------- | ------------------------------ |
| React        | 18.3.1  | UI Library                     |
| React DOM    | 18.3.1  | React rendering                |
| TypeScript   | 5.5.3   | Type safety                    |
| Vite         | 7.1.12  | Build tool                     |
| Tailwind CSS | 3.4.1   | Styling with cyan/purple theme |
| Lucide React | 0.344.0 | Icons (Play, Pause, etc.)      |
| Supabase     | 2.57.4  | Backend services               |
| ESLint       | 9.9.1   | Code linting                   |

## 🎓 AIML Quiz Championship

SYNAPSE SHOWDOWN was created for the **AIML Quiz Championship**, an intensive knowledge competition combining Artificial Intelligence and Machine Learning concepts. It serves as a reliable time management tool for quiz administrators and participants during the competition.

---

**Where Intelligence Meets Competition! 🚀✨**
"# Timer" 
