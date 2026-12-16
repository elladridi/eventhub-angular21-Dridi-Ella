# EventHub

EventHub is a small, client-side event catalog for a student association. Browse campus workshops, talks, sports and meetups, filter or search the list, save favorites, and open an event detail page. The sample event data and artwork are stored in the project; the app does not use an API, database, or authentication. The project/package name is `eventhub-ella-dridi`.

## Versions

- Angular framework: 21.2.27
- Angular CLI / build: 21.2.33
- TypeScript: 5.9.x
- Node.js: use an Angular 21 compatible LTS release
- npm: 11.x

## Install and run

```bash
npm install
npm start
```

Open `http://localhost:4200/`. The empty URL redirects to `/events`.

To create a production build:

```bash
npm run build
```

## Component structure

- `NavBar`: site identity and active links to Events and About.
- `Events`: event catalog, search, category filter, favorites Signal, and favorites count.
- `EventCard`: event summary with date/currency/uppercase pipes, details link, and favorite action. It receives data through `input()` and notifies the parent through `output()`.
- `EventDetail`: reads the parameterized route ID through router input binding and displays the matching event or a missing-event message.
- `About`: short project presentation, lazy-loaded with `loadComponent()`.
- `NotFound`: fallback page for unknown URLs.

The `Events` component defines the event data in `src/app/events/events.ts`; the `EventItem` interface is in `src/app/event.model.ts`. Local SVG illustrations are in `public/images/`.

## Features

- Standalone Angular components and routing.
- Six sample events in four categories, including three free events.
- Signal-based category filter, search, favorites list, and computed event list.
- `@for` with `track`, `@empty`, and `@if/@else` template control flow.
- Responsive event cards and navigation.
- `/events`, `/events/:id`, lazy `/about`, unknown-route page, and redirect from `/`.

## Screenshots

Before submission, capture 2–4 screenshots of the running app and save them in `docs/screenshots/`. Include the event catalog, a filtered list, and one detail or About page. Then embed each file here with Markdown image links.

## Manual checks

1. Visit `/events`, filter each category, and search for a term with no matches.
2. Save and remove a favorite; check that the button and saved count update.
3. Open an event detail, then try `/events/999` for the missing-event message.
4. Use the navigation links and visit an unknown URL such as `/anything`.
5. Open DevTools Network, clear the request list, and navigate to `/about` to see its lazy-loaded chunk.
