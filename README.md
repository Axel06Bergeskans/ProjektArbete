# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

# TV Shows – Web Application (Frontend 2, WEBB26)

A React application built with Vite and React Router that fetches and displays TV shows from an external API. Users can browse shows, view detailed information, search for titles, and save favorites.

## API

This project uses the **TVmaze API** (no API key or authentication required):
- **Documentation:** https://www.tvmaze.com/api
- **List of shows:** `https://api.tvmaze.com/shows`
- **Show details:** `https://api.tvmaze.com/shows/:id`
- **Search shows:** `https://api.tvmaze.com/search/shows?q=:query`

---

## Roles and Routes

| Role | Assigned To | Responsibility | Route |
| :--- | :--- | :--- | :--- |
| **Role 1: Overview** | Asako | Home page listing TV shows, shared `Card` component, and `Header` navigation | `/` |
| **Role 2: Detail View** | Roder | Detail page for a single TV show (`useParams`), back button, and favorite button | `/show/:id` |
| **Role 3: Search** | Axel | Search form and search results view | `/search` |
| **Role 4: My Collection** | Furkan | User's saved favorites and a form for personal notes and ratings (1–5) | `/my-collection` |

*Additional routes:* `*` renders a 404 page for non-existent paths.

---

## Contract (Shared Components & State)

### `Card` Component (Owned by Role 1)
Used across all roles to display TV shows in lists.

**Props received by `Card`:**
- `id` (number/string) – Unique ID of the TV show (used for linking to `/show/:id` and favorite actions)
- `title` (string) – Name of the TV show (`show.name`)
- `image` (string) – URL to the cover image (`show.image?.medium`), with a fallback if missing

**Displayed on the card:**
- Cover image, title and a clickable link navigating to the detail view (`/show/:id`).

### Favorites (`App.jsx` State / `FavoritesContext`)
Manages the user's saved TV shows across the application and persists data in `localStorage`.

**Available values and functions:**
- `favorites` (array) – List of saved TV show objects 
- `addFavorite(show)` – Adds a TV show to favorites
- `removeFavorite(id)` – Removes a TV show from favorites by `id`
- `isFavorite(id)` – Returns `true` or `false` depending on whether the show is already saved
- *(For Role 4)* `updateFavoriteDetails(id, note)` 

---

## Local Setup and Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Axel06Bergeskans/ProjektArbete.git](https://github.com/Axel06Bergeskans/ProjektArbete.git)
   cd ProjektArbete