# MiniBlog Explorer

MiniBlog Explorer is a small React blog reader built as a learning project. Browse posts and authors, search articles, read comments, save favorites, and try a simulated post submission using the JSONPlaceholder API.

## Features

- React Router navigation with active navigation links and a 404 page
- Post and author pages powered by JSONPlaceholder
- Search state reflected in the URL and memoized filtering
- Post details with comments, author links, and favorites
- Favorites shared through React Context and persisted in `localStorage`
- Post submission via Axios (JSONPlaceholder simulates creation; it does not persist the new post)
- Axios-based `useFetch` hook with loading, HTTP error, and cancellation handling
- Nested author routes

## Screenshots

### Accueil

![Page d’accueil de MiniBlog Explorer](./docs/screenshots/home.png)

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available scripts

```bash
npm run build
npm run lint
npm run preview
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/articles` | Searchable article list (`?q=...` for search) |
| `/articles/:id` | Article details and comments |
| `/auteurs` | Author list |
| `/auteurs/:id` | Author profile and articles |
| `/nouveau` | Simulated new article form |
| `/favoris` | Saved favorite articles |
| `*` | Not found |

## API

Data comes from [JSONPlaceholder](https://jsonplaceholder.typicode.com). Its `POST /posts` endpoint returns a simulated created post but does not store it.

## Source repository

The project is maintained on GitHub. Build the production site with `npm run build`; Vite writes the output to `dist`.
