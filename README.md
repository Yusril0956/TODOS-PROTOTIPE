# TODOS — Interactive Prototype

A static, monochrome task-manager prototype exported from Google Stitch. The repository contains **55 HTML screens**, **55 screen reference images**, and the shared design-system specification.

## Open the prototype

- Open `index.html` to start at the Home screen.
- Open `prototype-catalog.html` to browse and launch all 55 screens.
- Each screen lives in its own `todos_*/code.html` folder and loads the shared `prototype-nav.js` router.

## Navigation flows

The shared router connects the five primary destinations (Home, Today, Projects, Calendar, More), task creation and detail screens, project detail, Focus, search, notifications, settings, labels, and onboarding. Search terms are carried between the search screens with browser local storage. Screen-specific demos (filters, checkboxes, timers, dialogs, and visual previews) retain their own page-level interactions.

This is a front-end prototype. It does not include a backend, authentication, or a shared task database; creating or editing a task in one exported screen does not yet update task data on every other screen.

## Run locally

Open `index.html` directly in a modern browser, or run a simple local server from the repository root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with GitHub Pages

In the repository, open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save. Once Pages finishes publishing, the site root opens this prototype launcher.

## Design system

See [`design_system.md`](design_system.md) for the monochrome palette, Manrope typography, spacing, shape, and navigation-shell rules.

The exported screens load Tailwind CSS and Google Fonts from external CDNs, so a network connection is needed for the full styling and icon fonts.
