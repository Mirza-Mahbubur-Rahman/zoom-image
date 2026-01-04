# 🗺️ React Image Zoom & Pan (Vite + pnpm)

A lightweight **zoom & pan image viewer** built with **React**, **Vite**, and **pnpm**.  
It supports smooth zooming, draggable panning, keyboard shortcuts, and prevents white gaps by clamping the image inside its container.

Perfect for maps, diagrams, large images, or dashboards.

---

## ✨ Features

- 🔍 Zoom In / Zoom Out with defined min/max limits
- ⛔ Zoom controls automatically disable at zoom boundaries
- ⌨️ Keyboard support
  - `+` → Zoom In
  - `-` → Zoom Out
- 🖱️ Drag (pan) image when zoomed
- 🚫 Drag disabled when zoom level ≤ 100%
- 🔄 Image auto-resets when zoomed out to default
- 📦 Prevents white space by clamping image inside container
- 🖐️ Smooth pointer-based dragging (mouse & touch friendly)
- ⚡ Built with **Vite** for fast development

---

## 🛠️ Tech Stack

- ⚛️ React
- ⚡ Vite
- 📦 pnpm
- 🖱️ Pointer Events API

---

## 📦 Installation (Local Setup)

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Mirza-Mahbubur-Rahman/zoom-image.git
cd zoom-image
```

### 2️⃣ Install dependencies

```bash
pnpm install
```

### 3️⃣ Start the development server

```bash
pnpm run dev
```

### 4️⃣ Open in browser

http://localhost:5173

---

## 🎮 Controls

| Action         | Control                          |
| -------------- | -------------------------------- |
| Zoom In        | Button or `+` key                |
| Zoom Out       | Button or `-` key                |
| Drag Image     | Mouse / Touch (only when zoomed) |
| Reset Position | Zoom out to 100%                 |

---

## 📁 Project Structure (simplified)

```text
src/
├── assets/
│ └── Political-World-Map-3360.jpg
├── App.jsx
└── main.jsx
```

---

## 🚀 Future Enhancements

Planned or possible upgrades:

- 📍 Zoom towards mouse cursor (Google Maps style)
- 🧲 Inertia / momentum dragging
- 🔄 Double-click or key to reset zoom
- 🧭 Min / Max zoom limits
- 📱 Mobile gesture support (pinch to zoom)
- 🖼️ Support for dynamic images
- 🎯 Focus-based keyboard controls (only when viewer is active)

---

## 📄 License

This project is open-source and free to use for learning or commercial projects.
