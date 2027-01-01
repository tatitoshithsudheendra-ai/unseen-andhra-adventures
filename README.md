# Unseen Andhra

**Unseen Andhra** is a mobile-first tourism and cultural discovery web application that helps users explore lesser-known destinations in Andhra Pradesh.

It presents temples, hill stations, waterfalls, heritage sites, eco-tourism locations, local districts, festivals, and tribal traditions through an interactive and visually rich experience.

---

## Presentation Summary

> Andhra Pradesh has many famous tourist places, but several beautiful, cultural, and historically significant locations remain unexplored. Unseen Andhra solves this problem by bringing hidden destinations, district-level information, and local traditions into one simple digital travel guide.

### Core Idea

- Promote responsible and meaningful tourism.
- Help travellers discover places beyond popular destinations.
- Provide historical, cultural, and practical information in one place.
- Support a mobile-first experience similar to a tourism app.

---

## Project Objectives

1. Build an easy-to-use Andhra Pradesh tourism discovery platform.
2. Organize destinations by category and district.
3. Provide important details for each destination.
4. Allow users to save preferred destinations.
5. Present festivals and Jatharas in a timeline format.
6. Promote local heritage, tribal culture, and eco-tourism.
7. Create a fast, responsive, and visually engaging interface.

---

## Website Features

### 1. Welcome and Authentication

- Animated splash screen.
- Video-based sign-in and sign-up screen.
- Guest preview mode: no password or real account is required.
- User name and email are stored in the browser using `localStorage`.
- Sign-in, sign-up, and sign-out interactions.

### 2. Home Dashboard

- Personalized welcome message.
- Featured destination carousel.
- Category-based destination cards.
- Quick access to hill stations.
- Quick link to festivals and Jatharas.
- Logout control.

### 3. Explore Destinations

- Search by destination name, region, or description.
- Filter by:
  - Temples and Spiritual
  - Hill Stations
  - Water Bodies
  - Heritage Sites
  - Eco-Tourism
- Displays the number of matching hidden gems.
- Opens full destination details.

### 4. Destination Details

Each destination includes:

- Name and region.
- Main image.
- Short and complete descriptions.
- Historical background.
- Cultural significance.
- Local traditions.
- Recommended visiting time.
- Map coordinates.
- Save/un-save action.

### 5. Districts

- District search.
- District cover cards.
- Number of available places per district.
- District description and tagline.
- District-specific place list.
- Detailed place view.
- About Andhra Pradesh section.

District and place records are loaded from Supabase with TanStack React Query.

### 6. Heritage

- Dedicated heritage section for Andhra Pradesh cultural and historical content.

### 7. Festivals and Jatharas

- Timeline-style presentation.
- Festival name and category.
- Location and approximate timing.
- Historical or cultural explanation.
- Local significance.

### 8. Saved Gems

- Bookmark destinations using the heart action.
- View all saved places in a dedicated collection.
- Favorites remain on the current device using `localStorage`.
- Empty state encourages users to begin exploring.

### 9. Bottom Navigation

The application provides persistent mobile navigation for:

- Home
- Districts
- Explore
- Heritage
- Festivals
- Saved places

---

## Example Destinations

The project currently includes content for destinations such as:

- Ahobilam
- Gandikota
- Lambasingi
- Belum Caves
- Lepakshi
- Araku Valley
- Borra Caves
- Srisailam
- Horsley Hills
- Papikondalu
- Srikalahasti
- Kanipakam
- Chandragiri
- Kailasakona
- Nelapattu
- Pulicat

---

## Technology Stack

| Area                    | Technology                |
| ----------------------- | ------------------------- |
| UI                      | React 19                  |
| Language                | TypeScript                |
| Framework               | TanStack Start            |
| Routing                 | TanStack React Router     |
| Data fetching           | TanStack React Query      |
| Backend and database    | Supabase                  |
| Styling                 | Tailwind CSS 4            |
| UI components           | Radix UI                  |
| Icons                   | Lucide React              |
| Build tool              | Vite 7                    |
| Package manager         | Bun / npm                 |
| Validation              | Zod                       |
| Charts and UI utilities | Recharts, Radix UI, Embla |

---

## Application Architecture

```text
src/
├── routes/
│   ├── __root.tsx              # Root application shell
│   └── index.tsx               # Main application screen controller
├── components/                 # Screens and reusable UI components
├── data/
│   ├── destinations.ts         # Destination, category, and festival content
│   └── districts.ts            # District and place data types
├── hooks/
│   └── useDistricts.ts         # Supabase data fetching hooks
├── integrations/
│   └── supabase/
│       └── client.ts           # Supabase client configuration
├── lib/
│   └── app-state.tsx           # Shared application state and navigation
└── assets/                     # Images and branding assets
```

### Main Architecture Flow

```text
Root Layout
    ↓
AppProvider
    ↓
Splash Screen
    ↓
Authentication Screen
    ↓
Current Screen State
    ↓
Bottom Navigation
```

### Navigation Model

This project uses internal screen state instead of separate URLs for the main app screens.

The `screen` state in `AppProvider` controls which component is displayed:

- `home`
- `explore`
- `detail`
- `festivals`
- `favorites`
- `heritage`
- `districts`
- `district`
- `place`
- `about-andhra`

This keeps navigation responsive and creates an app-like experience inside a single web route.

---

## State Management

The application uses React Context for shared state:

- Logged-in user
- Current screen
- Active destination
- Active district
- Active place
- Selected category
- Favorite destinations
- Sign-in and sign-out actions

Browser persistence:

- `ua.user` stores guest user information.
- `ua.favorites` stores bookmarked destination IDs.

---

## Supabase Integration

District and place data are fetched from Supabase tables:

- `districts`
- `places`

The application requests both tables with TanStack React Query, then combines the place rows with their matching district.

The data hook uses a five-minute cache (`staleTime`) to reduce unnecessary network requests.

---

## Setup and Installation

### 1. Requirements

- Node.js 18 or newer
- Bun or npm
- A configured Supabase project

### 2. Install Dependencies

Using Bun:

```bash
bun install
```

Using npm:

```bash
npm install
```

### 3. Configure Environment Variables

Add the Supabase public project values to `.env`:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Do not place private Supabase service-role keys in frontend environment variables.

### 4. Start the Development Server

```bash
bun run dev
# or
npm run dev
```

Open the URL shown by Vite in the terminal.

### 5. Build for Production

```bash
bun run build
# or
npm run build
```

### 6. Preview the Production Build

```bash
bun run preview
# or
npm run preview
```

---

## Available Commands

| Command             | Purpose                           |
| ------------------- | --------------------------------- |
| `bun run dev`       | Start the development server      |
| `bun run build`     | Create a production build         |
| `bun run build:dev` | Create a development-mode build   |
| `bun run preview`   | Preview the production build      |
| `bun run lint`      | Run ESLint                        |
| `bun run format`    | Format source files with Prettier |

---

## Suggested Presentation Flow

### Slide 1: Title

- Unseen Andhra
- Hidden Cultural and Scenic Destinations of Andhra Pradesh
- Team members and project title

### Slide 2: Problem Statement

- Popular tourist locations receive most attention.
- Hidden destinations lack a centralized digital guide.
- Travellers need information about culture, heritage, and accessibility.
- Local stories and traditions are difficult to discover.

### Slide 3: Proposed Solution

Unseen Andhra is a mobile-friendly tourism platform that combines:

- Destination discovery
- Category and district browsing
- Historical information
- Cultural context
- Festival information
- Saved collections

### Slide 4: Target Users

- Domestic and international tourists
- Students and researchers
- Pilgrims
- Photographers
- Local travellers
- Tour operators
- Cultural heritage enthusiasts

### Slide 5: User Journey

```text
Open website
    ↓
Splash screen
    ↓
Sign in or sign up as guest
    ↓
View featured destinations
    ↓
Search or select a category
    ↓
Open destination details
    ↓
Save preferred destinations
```

### Slide 6: Website Structure

Use a diagram showing:

- Home
- Explore
- Districts
- Heritage
- Festivals
- Saved places
- Destination detail pages
- District and place detail pages

### Slide 7: Key Features

Demonstrate:

- Search and filters
- District browsing
- Destination detail pages
- Favorites
- Festival timeline
- Mobile navigation

### Slide 8: UI and UX

Explain:

- Warm saffron and teal theme
- Mobile-first layout
- Fraunces display font and Inter text font
- Large destination imagery
- Rounded cards and subtle shadows
- Lazy-loaded images
- Bottom navigation
- Responsive and touch-friendly controls

### Slide 9: Technology

Show the stack:

```text
React + TypeScript
        ↓
TanStack Start + TanStack Router
        ↓
Supabase for district and place data
        ↓
TanStack Query + React Context
        ↓
Tailwind CSS + Radix UI
```

### Slide 10: Data Flow

```text
Supabase Tables
      ↓
useDistricts() hook
      ↓
TanStack React Query cache
      ↓
District and place components
      ↓
User interface
```

### Slide 11: Live Demo

Prepare screenshots or follow this sequence:

1. Show the splash screen.
2. Sign in with a sample name and email.
3. Open the Home page.
4. Select a category.
5. Search for a destination.
6. Open Gandikota or Ahobilam.
7. Save the destination.
8. Open Saved Gems.
9. Browse districts.
10. Open the festivals timeline.

### Slide 12: Advantages

- Centralized tourism information
- Easy to use
- Visually appealing
- Mobile-friendly
- Category and district-based discovery
- Local culture and heritage included
- Fast client-side navigation
- Expandable with more destinations

### Slide 13: Limitations

- Authentication is currently guest/local demonstration mode.
- Favorites are stored only in the current browser.
- District data depends on the configured Supabase database.
- Some route transitions use local screen state rather than URL routes.
- Travel booking and live location services are not yet included.

### Slide 14: Future Enhancements

- Real user authentication.
- Cloud synchronization of saved places.
- Interactive maps and route planning.
- Transportation and accommodation recommendations.
- Weather and best-season information.
- Multilingual support.
- Telugu language interface.
- Reviews and travel ratings.
- Offline travel itinerary.
- Admin dashboard for destination management.
- AI-based personalized travel recommendations.

### Slide 15: Conclusion

- Unseen Andhra transforms hidden locations into accessible tourism experiences.
- It combines technology, culture, heritage, and responsible travel.
- The platform has a clear, scalable structure for future expansion.

---

## 5-Minute Demo Script

> “This is Unseen Andhra, a mobile-first digital tourism platform for discovering hidden locations in Andhra Pradesh. When the application opens, users see a visual splash screen and can continue in guest mode. After signing in, the home page presents featured destinations and categories. Users can explore temples, hills, water bodies, heritage sites, and eco-tourism locations. The Explore screen supports search and category filters. When a destination is selected, users can view its history, cultural importance, local traditions, coordinates, and recommended season. Users can also save destinations to their personal collection. The Districts section loads data from Supabase and organizes attractions by region. Finally, the Festivals section presents Jatharas and cultural events in a timeline.”

---

## 10-Minute Presentation Script

### Introduction

Begin with the problem: many important Andhra Pradesh locations are culturally valuable but remain less visible than famous destinations.

### Purpose

Explain that the project does not aim only to list places. It helps users understand the history, traditions, ecology, and local importance of each location.

### Demonstration

Show:

1. Splash and authentication.
2. Home categories.
3. Search and filtering.
4. Destination details.
5. Favorites.
6. District and place views.
7. Festival timeline.

### Technical Explanation

Explain that:

- React and TypeScript provide reusable UI components.
- TanStack Start manages the application structure.
- TanStack Router provides file-based routing.
- TanStack Query manages server data and caching.
- Supabase stores district and place information.
- React Context manages user, navigation, and favorites.
- Tailwind CSS provides the responsive visual system.

### Future Scope

End with real authentication, maps, routing, multilingual support, cloud favorites, and AI recommendations.

---

## ChatGPT Prompt for Presentation Generation

Use this prompt to prepare slides in ChatGPT:

```text
Create a professional presentation for a final-year or college project about
"Unseen Andhra", a mobile-first tourism website for discovering hidden places,
temples, hills, heritage sites, eco-tourism destinations, districts, and
festivals in Andhra Pradesh.

Use the following structure:
1. Title slide
2. Problem statement
3. Objectives
4. Proposed solution
5. Target users
6. Website modules
7. User flow
8. Search and category features
9. District and Supabase data flow
10. UI/UX design
11. Technology stack
12. Live demo flow
13. Advantages
14. Limitations
15. Future enhancements
16. Conclusion

Keep the presentation simple, attractive, and suitable for a viva or
project demonstration. Include one short explanation for every slide.
The content should be based on these features:
- React 19
- TypeScript
- TanStack Start
- TanStack Router
- TanStack React Query
- Supabase
- Tailwind CSS
- Radix UI
- Lucide React
- Local guest authentication
- Browser-based favorites
- Mobile bottom navigation
```

---

## Viva Questions and Answers

### What is Unseen Andhra?

It is a mobile-first tourism discovery web application that presents hidden and culturally significant places in Andhra Pradesh.

### What problem does the project solve?

It provides one platform for discovering less-known destinations and learning about their history, culture, and local traditions.

### Which frontend framework is used?

React 19 with TypeScript and TanStack Start.

### How is navigation managed?

The root route uses TanStack Router. Internal application screens are controlled through screen state in `AppProvider`.

### How are district and place records stored?

They are stored in Supabase and loaded with the `useDistricts()` TanStack Query hook.

### How are favorites stored?

Favorites are saved in browser `localStorage` under the key `ua.favorites`.

### Is authentication real?

The current authentication is a guest preview. It stores a name and email locally for demonstration purposes and does not create a real secure account.

### What styling system is used?

Tailwind CSS 4 is combined with custom CSS variables, gradients, shadows, typography, and animations.

### Is the website responsive?

Yes. It uses a centered mobile application layout with responsive grids and mobile bottom navigation.

### What future improvements are possible?

Real authentication, cloud favorites, maps, routes, hotel information, weather, offline support, Telugu localization, and AI recommendations.
