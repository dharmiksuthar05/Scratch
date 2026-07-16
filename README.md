# Shelf Notes

Shelf Notes is a redesigned book management app built with React and Vite. It now behaves like a polished mini product instead of a basic CRUD demo.

## What changed

- Stronger editorial-style UI with a responsive dashboard
- Local-storage powered data layer, so the app works without `json-server`
- Rich book records with category, year, pages, rating, description, and featured status
- Search, category filters, multiple sort modes, spotlight selection, duplicate, and reset actions
- Dedicated book details page plus reusable add/edit form with live preview and validation

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Notes

- Changes persist in the browser through local storage.
- The original sample data is seeded from `src/DB.json`.
- Use the "Restore sample shelf" action in the UI to get back to the starter dataset.
