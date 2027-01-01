# TODOS — Product & UI Prototype

A mobile-first productivity and task-management interface prototype built with HTML, Tailwind CSS, and JavaScript. This repository is the visual and interaction reference for the TODOS application: it documents the product's screen structure, monochrome visual language, navigation model, reusable UI patterns, and important interface states.

> **Project type:** static front-end prototype  
> **Primary target:** mobile  
> **Visual direction:** monochrome dark / obsidian  
> **Typography:** Manrope  
> **Primary navigation:** Home · Today · Projects · Calendar · More

This repository is a design and interaction prototype, **not yet the production Android application**. It does not contain a native Android implementation, backend service, authentication system, or shared production database.

---

## Contents

- [Product concept](#product-concept)
- [Design principles](#design-principles)
- [Visual identity](#visual-identity)
  - [Color system](#color-system)
  - [Typography](#typography)
  - [Spacing and shape](#spacing-and-shape)
  - [Motion](#motion)
- [Layout and navigation](#layout-and-navigation)
- [Reusable interface patterns](#reusable-interface-patterns)
- [Screen inventory](#screen-inventory)
- [Prototype interactions and data behavior](#prototype-interactions-and-data-behavior)
- [Repository structure](#repository-structure)
- [Run locally](#run-locally)
- [Design references and Android implementation direction](#design-references-and-android-implementation-direction)
- [Current limitations and known structure issue](#current-limitations-and-known-structure-issue)

---

## Product concept

TODOS is designed as a focused personal productivity workspace. Its interface brings together task capture, daily planning, project organization, calendar visibility, focus sessions, and productivity insights.

The product is organized around five persistent destinations:

| Destination | Role |
|---|---|
| **Home** | A high-level overview of today's focus, task progress, active projects, upcoming work, and a focus-session entry point. |
| **Today** | The user's day-focused task list and the place to review or complete today's work. |
| **Projects** | Project-oriented organization, project progress, and access to individual project details. |
| **Calendar** | A time-oriented view for understanding scheduled work and upcoming dates. |
| **More** | Access to secondary tools and application areas such as Inbox, Upcoming, Focus, Insights, Labels, Notifications, and Settings. |

The interface should make the next useful action easy to identify. It should avoid visual noise, excessive decoration, and unnecessary navigation complexity.

### Product areas represented in the prototype

- Task capture and editing.
- Task details and task completion.
- Inbox and upcoming tasks.
- Projects and project details.
- Labels and categories.
- Date, time, priority, and reminder selection.
- Focus timer and focus-session history.
- Productivity insights.
- Search and search filters.
- Notifications.
- Profile and application settings.
- Onboarding and preference setup.
- Empty, loading, error, offline, and recovery states.

---

## Design principles

### 1. Focus over decoration

The interface uses a restrained palette and a small number of surface levels. Visual emphasis should come from hierarchy, spacing, typography, and state—not from many competing accent colors.

### 2. Clear information hierarchy

Task titles and primary actions receive the strongest emphasis. Dates, project names, progress, and supporting metadata remain visible but visually secondary.

### 3. Consistent navigation

The five primary destinations use one shared navigation shell. A screen must not invent its own variation of the primary navigation. The selected destination should be immediately recognizable without moving or resizing the other items.

### 4. Contextual secondary surfaces

Dialogs, bottom sheets, filters, and quick actions should appear in context and preserve the user's current screen whenever possible.

### 5. Complete interface states

A screen is not considered fully designed only because its default state exists. Empty, loading, success, error, offline, and destructive-confirmation states are also part of the product experience.

### 6. Mobile-first composition

The prototype is composed around a narrow mobile canvas. Content should remain readable and usable on smaller devices, with scrolling used for long content rather than shrinking controls or text excessively.

---

## Visual identity

The visual system is a dark monochrome interface built around deep obsidian backgrounds, neutral elevated surfaces, high-contrast foreground text, and subtle borders.

### Color system

The values below are the design tokens defined in [design_system.md](design_system.md).

| Token / role | Hex value | Usage |
|---|---|---|
| Primary | `#FFFFFF` | Primary actions, selected emphasis, key icons |
| On primary | `#090909` | Text and icons placed on white primary controls |
| Main background | `#090909` | Main application canvas |
| Secondary background | `#111111` | Secondary panels and floating navigation surface |
| Surface | `#191919` | Standard cards and list containers |
| Elevated surface | `#222222` | Raised surfaces and selected navigation pill |
| Surface variant | `#353534` | Higher-contrast neutral surface |
| Border | `#262626` | Structural outlines and navigation border |
| Subtle border | `#303030` | Card borders and dividers |
| Primary text | `#F5F5F5` | Main content, task titles, headings |
| On-surface | `#E5E2E1` | Standard foreground on neutral surfaces |
| Secondary text | `#A0A0A0` | Supporting text, inactive navigation |
| Muted text | `#8E8E8E` | Timestamps, hints, placeholders, disabled content |
| Error | `#FFB4AB` | Validation and destructive/error feedback |
| Success | `#10B981` | Completion and positive feedback |

**Color usage rules**

- Keep the main canvas close to `#090909`; do not replace it with a generic blue-gray dark theme.
- Use surface elevation to distinguish cards, panels, and floating controls.
- Keep primary text close to white and supporting text neutral gray.
- Use semantic colors only when the meaning requires them, such as success or error.
- Avoid introducing unrelated purple, blue, or saturated accents.
- Do not use the same background value for every layer; subtle surface separation is important in a dark interface.

### Typography

**Manrope** is the primary typeface. The design tokens use weights 400, 500, 600, and 700.

| Token | Size | Weight | Line height | Intended use |
|---|---:|---:|---:|---|
| Display Large | 48 px | 700 | 1.16 | Large display text |
| Display Large Mobile | 32 px | 700 | 1.25 | Mobile display text |
| Headline Large | 32 px | 700 | 1.25 | Major screen headings |
| Headline Medium | 28 px | 600 | 1.28 | Secondary screen headings |
| Headline Small | 24 px | 600 | 1.33 | Section or feature headings |
| Title Large | 20 px | 600 | 1.40 | Prominent card or section titles |
| Title Medium | 16 px | 600 | 1.50 | Standard component titles |
| Title Small | 14 px | 600 | 1.43 | Compact titles |
| Body Large | 16 px | 400 | 1.50 | Main body copy |
| Body Medium | 14 px | 400 | 1.43 | Standard descriptions |
| Body Small | 12 px | 400 | 1.33 | Metadata and supporting copy |
| Label Large | 14 px | 600 | 1.43 | Main control labels |
| Label Medium | 12 px | 600 | 1.33 | Compact control labels |
| Label Small | 12 px | 600 | 1.45 | Small status labels |

Use typography to establish hierarchy. Avoid making every piece of text bold; task titles, metadata, labels, and descriptions should have visibly different roles.

### Spacing and shape

The spacing scale is based on an 8 px unit:

| Token | Value |
|---|---:|
| Extra small | 4 px |
| Small | 8 px |
| Medium | 16 px |
| Large | 24 px |
| Extra large | 32 px |

Important layout measurements:

- Standard horizontal content gutter: **20 px**.
- Sticky top app bar: **64 px** high.
- Floating bottom navigation: **60 px** high.
- Bottom navigation offset: **16 px** from the bottom edge.
- Bottom navigation width: `calc(100% - 32px)`, capped at **358 px**.
- Bottom navigation corner radius: **22 px**.
- Standard card radius: **12 px**.
- Primary and secondary button height: approximately **48 px**.
- Full capsule shape: **9999 px** radius.

The full radius scale in the design tokens is:

| Token | Value |
|---|---:|
| Small | 2 px |
| Default | 4 px |
| Medium | 6 px |
| Large | 8 px |
| Extra large | 12 px |
| Full | 9999 px |

Use larger radii for cards and floating surfaces, and capsule shapes only for elements that are intentionally pill-shaped.

### Motion

The motion tokens are intentionally short:

| Token | Duration | Timing |
|---|---:|---|
| Fast | 150 ms | ease-out |
| Standard | 250 ms | ease-in-out |

Motion should clarify a state change or navigation transition. Avoid long, decorative animations that delay common actions.

---

## Layout and navigation

### Mobile screen shell

The prototype uses a centered, mobile-first application canvas with a maximum-width mobile container. The intended visual reference is approximately a 390 px-wide mobile viewport.

The common screen shell consists of:

1. A dark application canvas.
2. A sticky top app bar.
3. A vertically scrollable content area.
4. A floating bottom navigation capsule on the five primary destinations.
5. Contextual dialogs or bottom sheets when needed.

The top app bar generally uses a dark, slightly translucent background, a subtle bottom border, and a height of 64 px. Screen content uses consistent 20 px horizontal gutters.

### Primary bottom navigation

The bottom navigation is a floating capsule, not a full-width bar attached to the bottom edge.

Its five destinations are:

1. Home
2. Today
3. Projects
4. Calendar
5. More

**Selected item**

- Uses an elevated neutral pill surface (`#222222`).
- Uses high-contrast foreground text and icon.
- Shows the destination label with its icon.
- Uses a full capsule radius.

**Unselected items**

- Use muted neutral foregrounds.
- Keep icon alignment and item dimensions consistent.
- Do not shift position when another destination becomes selected.

The navigation shell should remain visually stable across primary screens. Secondary screens such as task detail, project detail, settings, or editors may use their own contextual top bar, but they must preserve a clear path back to the originating area.

### Navigation behavior

- Switching primary tabs should not unexpectedly reset another tab's scroll or local screen state.
- A nested detail or editor should retain its originating context.
- Back navigation should return to the previous meaningful screen.
- The same tab item should have the same position, dimensions, icon treatment, and selected-state behavior everywhere.
- The floating capsule must not cover the last item in a scrollable list; content should provide sufficient bottom space.
- Respect system bars, safe areas, and keyboard insets when translating the design to Android.

---

## Reusable interface patterns

The following patterns should be treated as shared design language rather than recreated inconsistently on individual screens.

### App bars

- Sticky at the top of the mobile canvas.
- Consistent horizontal alignment and spacing.
- Leading back action on nested screens.
- Title truncation when space is limited.
- Supporting actions such as search, account, or notifications aligned to the trailing edge.

### Cards and grouped content

- Standard card surface: `#191919`.
- Subtle outline: `#303030`.
- Standard corner radius: 12 px.
- Use cards to group related content, not to wrap every individual text element.
- Maintain a clear difference between the page background, standard card, and elevated surface.

### Task rows

Task rows prioritize the task title and completion action. Due time, project, and other metadata should remain secondary. Repeated task rows should share the same alignment, touch target, spacing, and completion-state treatment.

The Home screen demonstrates task-oriented content such as today's focus, today's tasks, active project progress, upcoming work, and a focus-session entry point.

### Progress and project information

Project progress is communicated through a compact progress indicator and supporting values. Percentages and completed/total task counts should remain legible without overpowering the project name.

### Buttons

**Primary button**

- White foreground surface.
- Dark text and icon.
- Approximately 48 px height.
- 12 px corner radius.
- Used for the most important action in a context.

**Secondary button**

- Transparent or neutral surface.
- Subtle border.
- High-contrast text.
- Same height and alignment rules as primary buttons.

Destructive actions should be clearly distinguishable and should use a confirmation step when the action is irreversible.

### Inputs and task editors

Form controls should use consistent field heights, labels, hints, borders, and focus states. Related task properties—such as due date, reminder, priority, project, and labels—are grouped into contextual selection surfaces when appropriate.

### Dialogs and bottom sheets

Use dialogs for decisions that need explicit confirmation. Use bottom sheets for contextual selections or actions that should preserve the current screen beneath them.

Bottom sheets represented in the prototype include date/time/reminder selection, priority/project/label selection, interaction/responsive variants, and quick actions/filter/sort.

### Search

Search is represented as a flow rather than one static screen:

- Initial search.
- Live results.
- Filters.
- No-results state.

Search query text is carried between relevant prototype screens using browser local storage.

### Notifications

The notification center demonstrates chronological groups, unread indicators, read/unread visual differences, dismiss actions, mark-all-as-read, and clear-all behavior. Notification settings and empty states are represented separately.

### Feedback and system states

The prototype includes:
- Empty states.
- Loading skeletons and progress.
- Button loading and success feedback.
- Error and recovery states.
- Offline and destructive recovery states.
- Confirmation and warning dialogs.

These states are part of the intended UI specification and should be included when implementing the production application.

---

## Screen inventory

The repository's screen library is grouped into the following areas.

### 1. Primary navigation

| Screen | Purpose |
|---|---|
| Home | Overview of focus, tasks, projects, and upcoming work |
| Today | Day-focused task view |
| Projects | Project list and progress overview |
| Calendar | Calendar-based work planning |
| More | Entry point to secondary tools and settings |

### 2. Tasks and projects

- Inbox
- Upcoming
- Project detail
- Quick add task
- Create task full editor
- Task detail
- Edit task

### 3. Focus and insights

- Focus timer
- Focus completion
- Focus history
- Focus settings
- Insights

### 4. Labels and categories

- Labels and categories
- Category/label detail
- Create/edit label or category

### 5. Search and notifications

- Search initial state
- Search live results
- Search filters
- Search no-results state
- Notifications center
- Notification settings
- Notifications clear confirmation
- Notifications empty state

### 6. Settings and account

- Settings
- Profile
- Appearance
- Productivity settings
- Data and privacy
- About

### 7. Onboarding

- Welcome
- Capture and organize
- Plan and focus
- Insights introduction
- Workspace preferences
- Notification permission introduction
- Onboarding complete

### 8. Empty, error, loading, and recovery states

- Empty Home and Today
- Empty Inbox, Upcoming, and Calendar
- Empty Projects and Labels
- Empty Focus and Insights
- Empty Search and Notifications
- Error states and recovery
- Offline and destructive recovery
- Loading skeletons and progress
- Button loading and success feedback

### 9. Dialogs and sheets

- Dialogs, confirmations, and warnings
- Date, time, and reminders sheet
- Interaction and responsive sheet states
- Priority, project, and labels sheet
- Quick actions, filter, and sort sheet

The catalog is intended to be used as a complete screen/state checklist during implementation. Related screens may become one native Android screen with different state or parameters where that is a better architectural fit; the visual and interaction state represented by each prototype must still be accounted for.

---

## Prototype interactions and data behavior

The prototype uses HTML, CSS, and JavaScript to demonstrate navigation and selected local interactions.

The shared [prototype-nav.js](prototype-nav.js) file contains the route mapping and common navigation behavior for the exported screen set. Individual pages also contain their own interaction examples, such as checkboxes, filters, dialogs, timers, and feedback states.

The search flow stores its query under the browser local-storage key:

`todos-prototype-search-query`

This allows the query to be restored when moving between the search screens in the same browser.

### What the prototype does not provide

The repository is not a production data application:

- There is no backend API.
- There is no account authentication.
- There is no cloud synchronization.
- There is no shared persistent task database.
- Editing a task in one exported page does not establish a production-wide task record that automatically updates every other page.
- Browser interactions are demonstrations and should not be treated as a complete production implementation of reminders, notifications, or background scheduling.

A native application should implement real task persistence, cross-screen state updates, reminders, and notification behavior independently of the HTML demonstration logic.

---

## Repository structure

The repository contains the design specification, prototype launcher/catalog files, shared navigation script, and exported screen HTML files.

| File | Responsibility |
|---|---|
| `README.md` | Project overview, design documentation, and usage notes |
| `design_system.md` | Source of truth for design tokens and visual rules |
| `index.html` | Prototype entry/launcher page |
| `prototype-catalog.html` | Screen library and screen search |
| `prototype-nav.js` | Shared route mapping and navigation behavior |
| `todos_todos_*.html` | Exported individual screen prototypes in the current flattened layout |

The current export stores screen HTML files directly in the repository root. The filenames currently use the `todos_todos_...` prefix.

---

## Run locally

A local HTTP server is recommended so browser navigation and local storage behave consistently.

From the repository root:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

You can also open individual screen HTML files directly from the repository root, for example:

- [Home prototype](todos_todos_home_monochrome.html)
- [Today prototype](todos_todos_today.html)
- [Projects prototype](todos_todos_projects.html)
- [Calendar prototype](todos_todos_calendar.html)
- [More prototype](todos_todos_more.html)

### External resources

The exported pages load styling, typography, and icon resources from external CDNs. A network connection is required for the intended presentation when those resources are not cached, including:

- Tailwind CSS.
- Google Fonts / Manrope.
- Material Symbols Outlined.

---

## Design references and Android implementation direction

The prototype's monochrome design tokens and screen layouts are the implementation source of truth. The selected external design references guide the visual and interaction direction:

- **Mochy Music** — primary reference for natural-feeling navigation, navigation continuity, and overall interaction character.  
  https://github.com/The-Mochy-Projects/Mochy-Music
- **BitChord** — secondary reference for Compose-level component detail, transitions, and animation quality.  
  https://github.com/TeamBitChord/BitChord

These projects are references, not templates to copy wholesale. The TODOS screen structure and its design specification take priority.

### Direction for the native Android application

When converting this prototype into Android:

- Rebuild the interface natively using **Kotlin and Jetpack Compose**; do not use a WebView as the application UI.
- Use **Material 3** as a component foundation, with a custom TODOS theme based on the tokens in `design_system.md`.
- Implement the five-tab floating capsule as one shared navigation component.
- Treat Home as the baseline screen for layout, spacing, typography, and visual quality.
- Preserve the selected/unselected navigation behavior and screen state across tab changes.
- Use **Room** as the local source of truth for tasks, projects, labels, and other persistent data that the final feature set requires.
- Use **DataStore** for preferences rather than as a replacement for the task database.
- Use lifecycle-aware state collection and a unidirectional event/state flow.
- Represent the prototype's empty, loading, error, success, and confirmation states in the native application.

### Icon-system note

The current HTML prototype uses **Material Symbols Outlined** (the `material-symbols-outlined` class and `data-icon` attributes). It is not currently a Lucide-based prototype.

For the native Android implementation, Lucide may be adopted as the single primary icon family if desired. Map each existing icon meaning to a Lucide equivalent consistently, retain a coherent outline weight, and use custom vector assets only where a suitable icon does not exist. Do not mix several icon families arbitrarily.

---

## Current limitations and known structure issue

The screen files are currently flattened into the repository root, but some navigation targets in `index.html`, `prototype-catalog.html`, and `prototype-nav.js` still use the earlier nested-folder format (for example, `todos_home_monochrome/code.html`).

As a result, the direct root-level screen files are present, but some launcher, catalog, and in-screen navigation links may not resolve until those legacy paths are updated to the current flat filenames.

This is a file-path consistency issue, not an intended design behavior. The route map, launcher links, and catalog entries should be synchronized whenever the exported screen filenames or folder structure change.

The prototype also depends on external CDN resources for its full visual styling and typography, and does not include production backend or shared database behavior.

---

## Design source of truth

When a design decision is unclear, use this priority order:

1. **The actual screen prototype** — source for screen content, layout, and represented states.
2. **[design_system.md](design_system.md)** — source for colors, typography, spacing, shapes, and navigation-shell measurements.
3. **Mochy Music** — primary interaction and navigation reference.
4. **BitChord** — secondary reference for component details and motion.

Keep the result recognizably TODOS: focused, restrained, monochrome, consistent, and designed for mobile use.
