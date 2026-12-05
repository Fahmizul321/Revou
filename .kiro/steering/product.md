# Product

A personal browser dashboard called **My Dashboard**. It runs entirely client-side with no backend or build step.

## Features

- **Greeting card** — live clock, current date, and time-aware greeting (morning/afternoon/evening/night)
- **Custom name** — user sets their name via a modal; shown in the greeting and top bar
- **Light / Dark mode** — toggle persisted to `localStorage`; controlled via `data-theme` attribute on `<html>`
- **Focus Timer** — Pomodoro-style countdown with preset durations (25/50/90 min) and a custom input (1–180 min); duration persisted to `localStorage`
- **To-Do List** — add, edit (inline), complete, and delete tasks; persisted to `localStorage`
- **Quick Links** — add labeled URL shortcuts rendered as pill chips; persisted to `localStorage`

## Persistence

All user data lives in `localStorage` under the keys: `userName`, `theme`, `timerDuration`, `todos`, `quickLinks`. There is no server, login, or external data source.
