# Specification

## Summary
**Goal:** Build ThermoTrack, a creative temperature tracking web app that fetches live weather data from the Open-Meteo API, displays it with a bold heat/cold-themed UI, and lets users save readings to a Motoko backend canister.

**Planned changes:**
- Motoko backend actor storing temperature records (location, tempCelsius, timestamp) with `addReading`, `getReadings`, and `getLatestByLocation` functions
- React frontend with a city name input that fetches live temperature data from the Open-Meteo API (no API key required)
- Display of current temperature (Celsius and Fahrenheit), feels-like temperature, weather condition, and an hourly temperature line chart for the current day
- "Save Reading" button that calls the backend to persist the current reading, plus a history panel showing saved readings sorted by most recent first
- Bold dark UI theme: deep navy gradient background, glassmorphism cards, dynamic temperature color scale (cyan for cold → amber/red for hot), animated floating orbs, and smooth fade-in/slide-up transitions
- Fully responsive layout for desktop and mobile
- Hero background image and thermometer icon served from `/assets/generated/`

**User-visible outcome:** Users can search a city, view live temperature data and an hourly trend chart, save readings to the canister, and browse a history log — all within a visually striking dark, gradient-themed interface.
