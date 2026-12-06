# THE SYSTEM — Solo Leveling Training PWA

Persönliche Offline-First Progressive Web App (PWA) für Knie-Reha, Oberkörper-Krafttraining im Gym und den 4×3 Handstand-Skill-Tree — mit deinen 13 Trainings-Logs und 6 Physio-Terminen vorinstalliert.

## Enthaltene Dateien
- `index.html` — App-Struktur & PWA-Metadaten
- `styles.css` — Solo-Leveling-Hologramm-UI (mobil-optimiert inkl. Safe-Area)
- `app.js` — Gesamte App-Logik, Seed-Daten, Skill-Tree, Meilensteine & Backup-Engine
- `manifest.json` — Web App Manifest für Vollbild-Installation
- `sw.js` — Service Worker für Offline-Betrieb im Gym
- `icon-192.png` & `icon-512.png` — App-Icons

## In 2 Minuten auf dem Handy installieren

PWAs benötigen HTTPS für die Installation. Zwei kostenlose Wege:

### Option A: Netlify Drop (am schnellsten, ohne Account)
1. Entpacke diese ZIP-Datei in einen Ordner.
2. Öffne [https://app.netlify.com/drop](https://app.netlify.com/drop) am PC und ziehe den entpackten Ordner ins Fenster.
3. Öffne die erzeugte HTTPS-URL auf deinem Handy.

### Option B: GitHub Pages
1. Erstelle ein GitHub-Repository und lade alle Dateien aus der ZIP-Datei hoch.
2. Aktiviere unter **Settings → Pages** den Branch `main` (Root `/`).
3. Öffne die erzeugte `github.io`-URL auf deinem Handy.

### App zum Startbildschirm hinzufügen
- **Android (Chrome):** URL öffnen → oben auf **+ INSTALL** (oder im Tab *SYSTEM* auf *Auf Gerät installieren*) tippen.
- **iPhone (Safari):** URL öffnen → unten auf **Teilen (□↑)** → **Zum Home-Bildschirm**.

## Lokales Backup
Alle Daten liegen lokal im Browser (`localStorage`). Nutze im Tab **SYSTEM** jederzeit **JSON-Backup exportieren**, um deine Daten im kompatiblen Format zu sichern.
