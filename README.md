# TeamHub Nexus: Tactical Operative Command Center

TeamHub Nexus is a high-performance, enterprise-grade administrative dashboard designed for strategic operative management. Built with a focus on polish, performance, and advanced interactivity.

## 🚀 Key Features

### 🛡️ 1. Mock Authentication & Role‑based UI
- Secure session-based authentication logic.
- Protected routes ensuring only authenticated operatives access sensitive sectors.
- Role-based rendering (Admin vs. Operative) with adaptive UI elements.

### 🌍 2. Multi‑language Support (i18n)
- Integrated `react-i18next` for global accessibility.
- Support for **English**, **Urdu**, and **Español** with a live language switcher.

### 📡 3. Real‑time Notification System
- Simulated WebSocket transmissions for critical system alerts.
- Live pulse notifications for security intrusions, node status, and operative syncs.

### 📤 4. Strategic Data Export
- One-click **CSV Export** using `PapaParse`.
- Dynamic **PDF Report Generation** with `jsPDF` and `autoTable`, branded with tactical headers.

### 🧠 5. Smart Intel Search
- **Debounced input** (300ms) for optimized performance during search.
- **Persistent Search History** stored in `localStorage` for rapid recalibration.

### 🗺️ 6. Interactive Geospatial Mapping
- **Leaflet Integration** to visualize operative distribution globally.
- Interactive markers and 3D overlays for sector analysis.

### 📲 7. Progressive Web App (PWA)
- Fully installable on mobile and desktop via `vite-plugin-pwa`.
- Offline-ready with cached tactical assets.

### 🎨 8. Dynamic Theme Builder
- Live **Accent Color Picker** with 5 tactical presets.
- Persistent Dark/Light mode toggle synchronized across components.

### 🧩 9. Kanban Todo Manager
- Drag-and-drop task management powered by `@hello-pangea/dnd`.
- Real-time progress updates for operative objectives.

### 🗣️ 10. Ghost Protocol: Voice Commands
- Interactive voice control using **Web Speech API**.
- Key navigation commands: "Open Dashboard", "View Users", "Toggle Theme".

### 🧪 11. Comprehensive Testing
- Unit and integration tests powered by **Vitest** and **React Testing Library**.

---

## 🛠️ Tech Stack

- **Framework**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4.0
- **Animations**: Motion (Framer Motion)
- **Icons**: Lucide React
- **Data Viz**: Recharts + Three.js
- **State**: React Context API
- **Maps**: Leaflet

## 📦 Getting Started

1. **Clone and Install**:
   ```bash
   npm install
   ```

2. **Development**:
   ```bash
   npm run dev
   ```

3. **Build Tactical Assets**:
   ```bash
   npm run build
   ```

4. **Run Unit Tests**:
   ```bash
   npx vitest
   ```

---

## 🛡️ Security
- **Content Security Policy**: Implemented via meta tags.
- **Simulated Rate Limiting**: Nexus firewall prevents rapid-fire API spamming.
- **JWT Mocking**: Token-based persistence simulations for session safety.

---
*Developed for excellence in operative management.*
