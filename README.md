# Guestara Occupancy Calendar

A hotel front-desk operations tool for visualizing room occupancy and managing bookings.

---

## Tech Stack

- **Vite** + **React** (JSX, no TypeScript)

- **Material Symbols Outlined** icon font loaded from Google Fonts
- **Inter** font loaded from Google Fonts
- No UI component libraries, no calendar libraries, no date manipulation libraries
- Native `Date` API for all date logic

---

## Getting Started

```bash
# Clone the repository
git clone <repo-url>
cd hotel-heatmap-project

# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

The app fetches booking data from `/bookings.json`. This file must exist in the `public/` folder at the project root. A pre-populated `public/bookings.json` with 2615 booking records is included in the repository.

---

## Project Structure

```
├── components/          UI components organized by feature
├── context/             React context and reducer (global state)
├── src/                 App root, entry point, styles, custom hooks
├── utils/               Pure utility functions (date, stats, CSV)
├── public/              Static assets (bookings.json, favicon)
├── index.html           HTML entry point
├── vite.config.js       Build configuration
└── package.json         Dependencies and scripts
```

---

## Key Files

### `components/`
| Folder / File | Purpose |
|---|---|
| `Calendar/` | Month view grid, heatmap colors, day cells, month navigation, legend |
| `BookingPanel/` | Sidebar showing bookings in a selected date range, CSV export |
| `SearchBar/` | Global search input with live overlay results |
| `Alltransaction/` | All bookings table with pagination and filter controls |
| `navbar.jsx` | Sticky top navigation — brand, search bar, filter dropdowns |
| `StatsStrip.jsx` | Four stat cards — revenue, occupancy, longest stay, top room |

### `context/`
| File | Purpose |
|---|---|
| `AppContext.jsx` | `useReducer`-based global state: bookings, filters, selection, month navigation |

### `src/`
| File | Purpose |
|---|---|
| `App.jsx` | Root layout composing all major components |
| `main.jsx` | React DOM entry point, wraps App in `AppProvider` |
| `index.css` | Tailwind imports and custom theme tokens |
| `hooks/useDragselection.js` | Document-level mouse drag detection for date range selection |

### `utils/`
| File | Purpose |
|---|---|
| `dateUtils.js` | All date logic: parsing, formatting, range checks, occupancy map |
| `statsCal.js` | Revenue, occupancy rate, longest stay, and top room calculations |
| `BookingToCSV.js` | Converts booking array to CSV and triggers download |

---

## Features

### Core Features
- **Month view calendar grid** with occupancy heatmap
- **Heatmap color scale** from white (empty) through blue (low) to deep red (full)
- **Month navigation** with prev, next, and today buttons
- **Drag to select** a date range across calendar cells
- **Booking detail sidebar** showing bookings for the selected range
- **CSV export** of selected range bookings
- **Loading and error states** for data fetching

### Open Scope Features
- **Stats strip** showing total revenue, average occupancy, longest stay, and most booked room — all updating with month navigation
- **Search bar** with live overlay results by guest name and room number
- **All bookings table** at the bottom with pagination
- **Room type filter** that updates the heatmap dynamically
- **Status and source filters** that apply to the all bookings table
- **Three tier information architecture**: heatmap for availability, sidebar for selected range details, all bookings table for search and management

---

## Booking Data Format

```json
{
  "id": "BK1001",
  "guestName": "Mason Sato",
  "roomNumber": "402",
  "roomType": "Penthouse",
  "checkIn": "2026-01-01",
  "checkOut": "2026-01-03",
  "guests": 2,
  "totalAmount": 44000,
  "currency": "INR",
  "status": "confirmed",
  "source": "Airbnb"
}
```

Status values in the dataset: `confirmed`, `checked_in`, `checked_out`, `cancelled`.

---
## Notes
See ['NOTES.md](./NOTES.md) for understanding the product understanding and planned features

## Development Log

See [`DEVLOG.md`](./DEVLOG.md) for a day-by-day account of how this project was built — decisions, bugs caught, and refinements made across the period of developement.
