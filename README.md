# FlixNet – TV Shows Web Application

Frontend 2 – WEBB26

FlixNet is a React application built with Vite and React Router
that fetches and displays TV shows from the TVmaze API.

Users can browse TV shows, filter by genre, search for titles,
view detailed show information, save favorites, and write
personal notes and ratings.

## Features

- Browse TV shows
- Search shows by title
- Filter shows by genre
- View detailed show information
- Add and remove favorites
- Write personal notes and ratings (1–5)
- Persistent storage using localStorage
- Responsive design
- Loading states and error handling
- Custom 404 page

## Technologies

- React
- Vite
- JavaScript
- CSS
- React Router
- React Icons
- Lottie React
- TVmaze API
- localStorage

## API

This project uses the TVmaze API.
No API key or authentication is required.

- Documentation: https://www.tvmaze.com/api
- List of shows: `https://api.tvmaze.com/shows`
- Show details: `https://api.tvmaze.com/shows/:id`

Search and genre filtering are handled locally using
the fetched TV show data.

## Roles and Responsibilities

| Role                  | Assigned To | Responsibility                                                                                                                    |
| --------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Role 1: Overview      | Asako       | Home page, show listing and shared ShowCard component                                                                             |
| Role 2: Detail View   | Roder       | Navigation, dynamic show details, API fetching, poster, overview, rating, genres, metadata, back navigation and responsive layout |
| Role 3: Search        | Axel        | Search functionality and filtering of TV shows                                                                                    |
| Role 4: My Collection | Furkan      | Favorite collection, personal notes, ratings and persistent storage                                                               |

## Routes

| Route            | Component    | Description                                 |
| ---------------- | ------------ | ------------------------------------------- |
| `/`              | Home.jsx     | Browse, search and filter TV shows          |
| `/shows/:id`     | ShowInfo.jsx | Detailed information about a selected show  |
| `/my-collection` | Favorite.jsx | Saved favorites, personal notes and ratings |
| `*`              | NotFound.jsx | Custom 404 page                             |

## Shared Components and State

### ShowCard Component

The ShowCard component is used to display TV shows
on the home page and in My Collection.

**Props:**

- `show` (object) – Contains information about a TV show.

**Displayed information and functionality:**

- Show poster
- Show title
- Show rating
- Link to the detail page
- Favorite toggle button

### MovieContext

MovieContext manages shared application state
throughout the application.

**Available values and functions:**

- `selectedGenre` – Currently selected genre.
- `setSelectedGenre` – Updates the selected genre.
- `searchQuery` – Current search input.
- `setSearchQuery` – Updates the search input.
- `favorites` – Array of saved TV shows.
- `toggleFavorite(show)` – Adds or removes a show.
- `isFavorite(id)` – Checks whether a show is saved.

Favorites are persisted using localStorage.

## Detail View

The detail view uses `useParams` to retrieve the show ID
from the URL and fetches the corresponding data from TVmaze.

The detail page displays:

- Show title and poster
- Average rating
- Genres
- Overview
- Language
- Status
- Premiere and end dates
- Runtime
- Network or streaming platform

The page also includes loading states, error handling,
back navigation and a responsive layout.

## My Collection

Users can save TV shows to their personal collection
and remove them at any time.

For each saved show, users can:

- Write personal notes
- Select a rating between 1 and 5
- Save and update their review

Favorites and reviews are stored in localStorage
and remain available after refreshing the application.

## Styling

The application uses shared CSS variables defined
in `index.css` to maintain a consistent visual theme.

Individual components use CSS for their specific
layout and styling requirements.

## Local Setup and Installation

### 1. Clone the repository

```bash
git clone https://github.com/Axel06Bergeskans/ProjektArbete.git
cd ProjektArbete
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### 4. Build for production

```bash
npm run build
```

### 5. Preview the production build

```bash
npm run preview
```
