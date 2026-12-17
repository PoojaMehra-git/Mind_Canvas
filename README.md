# MindCanvas 🌿

A calm, minimalistic mental reflection and journaling web application designed to help users express thoughts freely, receive supportive AI-generated reflections, and revisit past entries effortlessly.

## ✨ Key Features

- **Distraction-Free Journaling:** Clean, soft-toned interface built for focused daily writing and mood reflection.
- **AI-Powered Reflections:** Connects to a custom Node.js backend (`POST /api/reflect`) to generate thoughtful, empathetic insights based on journal entries.
- **Persistent Local Storage:** Automatically saves journal entries locally in the browser (`localStorage`) for instant access and privacy.
- **Past Journals Drawer:** Slide-over drawer to browse, filter, and search through previous reflections in real time.
- **Responsive Design:** Seamless layout across desktop and mobile viewports.
- **Mood Badges & Micro-Actions:** Displays AI-generated reflections with mood indicators and gentle, actionable prompts.
- **Easy Entry Management:** Save and delete past journal entries effortlessly from the slide-out drawer.


## 🛠️ Tech Stack

- **Frontend:** React.js, Vite, Tailwind CSS, Lucide React
- **Backend:** Node.js, Express.js
- **Storage:** Browser `localStorage`
- **Design:** Wireframed and prototyped in Figma

## 📂 Project Structure
```
MindCanvas/
├── Frontend/
│   └── mindcanvas/        # React + Vite + Tailwind CSS client
├── Backend/               # Node.js + Express API (/api/reflect)
├── NOTES.md               # Architecture & development notes
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm

### 1. Clone the repository
```bash
git clone https://github.com/PoojaMehra-git/Mind_Canvas.git
cd MindCanvas
```

### 2. Setup & Run Backend
```bash
cd Backend
npm install
# Create a .env file in Backend/ and add:
# PORT=5000
# GEMINI_API_KEY=your_gemini_api_key_here
npm start
```

### 3. Setup & Run Frontend
```bash
cd Frontend/mindcanvas
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

## 🔗 Live Demo

- **Frontend (Vercel):** [MindCanvas Live](https://mind-canvas-map3.vercel.app)
- **Backend API (Render):** [MindCanvas Backend on Render](https://mind-canvas-backend-mnsp.onrender.com) 

## 📌 Future Improvements

- Full entry detail modal/view for longer reflections
- Mood trend visualization over time
- Optional cloud backup with user authentication