# Dev Log

If you want to understand what I did day-wise, read this file.

---

## Day 1 — May 7, 2026 — Understanding the Product

Received the assignment brief on the evening of May 6. Day 1 was not spent writing any code. The entire day was spent reading the brief multiple times and thinking about the final user — a hotel front desk staff member who needs to answer availability questions instantly, find guest information quickly, and get a monthly overview at a glance.

Key questions I asked myself:
- What does a front desk person actually need to see first thing in the morning?
- What slows them down in their current workflow?
- What makes them efficient?

From this thinking came the three tier information architecture:
- The heatmap answers: how full are we tonight?
- The sidebar answers: who is here during these dates?
- The all bookings table answers: let me find or manage a specific booking

Also made the decision on day 1 that the heatmap would only ever show confirmed and checked in bookings. Pending and cancelled are noise for someone trying to answer availability questions at a front desk.

Spent the afternoon designing the UI on Stitch, extracting design tokens, and planning the component hierarchy and state management strategy before writing a single line of code.

Tech decisions made on day 1:
- Vite + React, no Next.js — purely client side, no backend needed
- Context API + useReducer — single state source, coordinated updates
- Native Date API only — no moment, no dayjs, demonstrate date logic understanding
- No calendar libraries — build the grid logic from scratch
- Tailwind CSS v4 via Vite plugin

---

## Day 2 — May 8, 2026 — Core Development

Started the actual development work. Built everything in this order:

Started with the foundation — dateUtils functions first before touching any React. Wrote parseLocalDate, toMidnight, toDateKey, generateMonthGrid and tested each one manually in the browser console before moving on.

Then built components bottom up — StatCard before StatsStrip, BookingCard before BookingPanel, DayCell before CalendarGrid. Each component was built as a static visual shell first, then wired to real data.

Core things completed on day 2:
- Full project scaffold with Tailwind v4 configuration
- Context and reducer setup with all actions
- All dateUtils functions implemented and verified
- Occupancy map calculation with confirmed and checked in only
- Calendar grid rendering with heatmap colors
- Month navigation working
- Drag selection using document level mouse events and elementFromPoint
- Booking detail sidebar showing bookings for selected date range
- CSV export with disabled state when selection is empty
- Stats strip with revenue, occupancy, longest stay, most booked room
- Search bar with live overlay results
- Data fetching from public/bookings.json with loading and error states

---

## Day 3 — May 9, 2026 — Refinement and Open Scope

Day 3 was about making the codebase honest and the product decisions defensible.

Refinements made:
- Fixed room type filter to affect heatmap dynamically with derived room counts instead of hardcoded values
- Separated filter responsibilities clearly — room type affects heatmap, status and source only affect the all bookings table
- Fixed the heatmap to use percentage based color scale when room type filter is active so 3/3 suites shows as fully booked not 3/10
- Disabled profile and settings icons in navbar with tooltip — they are intentional placeholders for a production authentication system
- Added all bookings table with pagination at the bottom of the page
- Verified the inclusive exclusive checkout convention across multiple test cases
- Reconsidered the search highlighting requirement from the assignment. The spec suggested highlighting matching dates on the calendar while searching. After evaluating the actual UX decided this created too much visual noise during typing. Replaced with a click-to-reveal detail card pattern — results list on typing, full booking detail view on click, back button to return. This felt more aligned with how a front desk person actually uses a search tool under time pressure.
- Added skeleton loading
- Wrote README.md, NOTES.md, and DEVLOG.md

Bugs caught and fixed on day 3:
- data-date attribute was passing a Date object instead of a string — broke drag detection
- onMouseDown was being called immediately on render instead of on click — fixed with arrow function wrapper
- Occupancy map was using new Date(isoString) in one place — replaced with parseLocalDate

---

## Files Created (All Three Days)

```
README.md
NOTES.md
DEVLOG.md
context/AppContext.jsx
components/navbar.jsx
components/StatsStrip.jsx
components/Calendar/CalendarGrid.jsx
components/Calendar/CalendarHeader.jsx
components/Calendar/DayCell.jsx
components/Calendar/HeatmapLegend.jsx
components/BookingPanel/BookingPanel.jsx
components/BookingPanel/BookingCard.jsx
components/SearchBar/SearchBar.jsx
components/SearchBar/SearchCard.jsx
components/Alltransaction/alltransactions.jsx
components/Alltransaction/Pagination.jsx
components/Alltransaction/StatusBadge.jsx
components/Alltransaction/TransactionRow.jsx
components/Alltransaction/TransactionTable.jsx
components/Alltransaction/FilterBar.jsx (unused — kept for reference)
src/hooks/useDragselection.js
src/App.jsx
src/main.jsx
src/index.css
utils/dateUtils.js
utils/statsCal.js
utils/BookingToCSV.js
```
