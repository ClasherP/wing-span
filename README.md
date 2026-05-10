# WingSpan

> A minimalist focus companion — curated lofi, ambient soundscapes, a Pomodoro timer, and a live weather display, all in one serene interface.

Built for the **UoR x ELANCO inaugural Hackathon** by **Team WingSpan**.

---

## Features

| Feature | Description |
|---|---|
| **Focus Timer** | Pomodoro-style countdown, configurable from 1–180 minutes (default 25 min) |
| **Task Manager** | Add, complete, and delete tasks for the current session |
| **Ambient Soundscapes** | Independent volume sliders for Rain, Wind, Night, and Birds |
| **Lofi Music Player** | 10 curated lofi tracks with previous/next controls and a progress scrubber |
| **Live Weather** | Real-time temperature, condition, and location via the browser Geolocation API |
| **Session Naming** | Editable session title displayed front and centre |
| **Focus Mode** | One-click declutter to hide secondary panels |

---

## Tech Stack

- **HTML5 / CSS3 / Vanilla JavaScript** — no frameworks, no build step
- **[Open-Meteo API](https://open-meteo.com/)** — free, no-key weather data
- **[OpenStreetMap Nominatim API](https://nominatim.openstreetmap.org/)** — reverse geocoding for location names
- **Web Audio API** — ambient sound mixing
- **Google Fonts** — Playfair Display, DM Mono, DM Sans

---

## Getting Started

No installation or build step required. Just serve the files over HTTP.

**Option 1 — VS Code Live Server**

Open the project folder in VS Code, right-click `index.html`, and choose **Open with Live Server**.

**Option 2 — Python**

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

**Option 3 — Any static host**

Deploy the folder as-is to GitHub Pages, Netlify, Vercel, or any static file host.

> **Note:** The weather widget requires location permission from the browser. If denied, the widget displays a placeholder.

---

## Project Structure

```
paw-focus/
├── index.html          # App shell and markup
├── main.js             # Timer, tasks, music player, weather, and UI logic
├── main.css            # Glassmorphism design system and layout
├── rain.mp3            # Rain ambiance
├── wind.mp3            # Wind ambiance
└── lofi-tracks/        # 10 curated lofi music tracks
```

---

## Hackathon Context

Paw Focus was created at the **UoR x ELANCO Hackathon** (May 2025) — the university's inaugural student hackathon. We challenged ourselves to build a productivity tool that encourages healthier study habits. Our approach was to combine the proven Pomodoro technique with an immersive audio environment, reducing the urge to alt-tab or open distracting apps.

---

## Team WingSpan

Built with care by the WingSpan team at the University of Reading.

---

## License

This project is submitted as a hackathon entry and is provided for educational and demonstration purposes.