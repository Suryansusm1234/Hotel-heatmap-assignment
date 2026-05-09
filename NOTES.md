# Notes

This file explains the product decisions, trade-offs, and things I would do differently with more time.

---

## Open Scope Features — Why These Were Chosen

**Stats Strip** — Month level metrics are the first thing a hotel manager checks when they open the dashboard. Revenue is recognized on checkout date rather than check-in because that is when the payment is actually collected. The stats update with month navigation so you can compare any month historically, not just the current one.

**Search Bar** — Front desk staff need to answer guest enquiries instantly. A guest calls and asks about their booking — the search bar gives the answer in seconds without navigating the calendar. Results appear in an overlay so the calendar context is never lost. The search currently matches guest name and room number.

**All Bookings Table with Pagination** — I invented this feature because a hotel with hundreds of bookings needs a way to browse and filter everything without breaking the UI. Ten entries per page keeps the page performant even with large datasets. The status, room type, and source filters apply to this table, not the heatmap.

**Three Tier Information Architecture** — This was the most important product decision. The app is separated into three distinct views, each answering a different question. The heatmap answers how full are we on a given day. The sidebar answers who is staying during these specific dates. The all bookings table answers let me find or manage a specific booking. This separation prevents information overload — each tier has one job and does it well.

---

## Heatmap Design Decisions

The heatmap always shows confirmed and checked_in bookings only, regardless of any filter selection. This is hardcoded by design and deliberately not exposed to the user. The heatmap answers one operational question — how many rooms are physically occupied tonight — and only active bookings answer that question. Cancelled bookings represent rooms that are available, and checked_out bookings represent that the rooms previously occupied are now free. Both are excluded because they do not reflect real occupancy.

The status filter never affects the heatmap. It applies only to the all bookings table. The room type filter does affect the heatmap because filtering to a specific room type changes which rooms are being counted. When a room type is selected, the total room count is derived dynamically from the data so the occupancy percentage and color scale remain accurate regardless of which type is selected.


---

## Date Logic

All dates are handled in local time (IST) throughout the project. The bookings data contains only date strings like `"2026-02-10"` with no time component. Using `new Date(isoString)` would parse as UTC and shift dates by 5 hours 30 minutes in IST, breaking the entire calendar. A custom `parseLocalDate` function handles all date string parsing by splitting on hyphens and constructing a local midnight Date object directly.

The inclusive-exclusive checkout convention: a booking with `checkIn: "2026-02-10"` and `checkOut: "2026-02-13"` occupies the nights of Feb 10, 11, and 12. Feb 13 is checkout day and the room is free that night. This is implemented with a strict less-than condition in the occupancy map loop: `while (current < end)`.

---

## Trade-offs

Drag selection uses document-level mouse events with `elementFromPoint` instead of `onMouseEnter` on individual cells. This handles fast drags correctly without missing cells, but it means the drag does not work on touch devices. Mobile was explicitly out of scope for this project.

Pagination shows 10 entries per page in the all bookings table. This is a reasonable default for a desktop operations tool with 200+ bookings, but in production the page size should be user-configurable or at least respect a query parameter.

Stats are computed on every render from the raw bookings array. With 2615 records this is fast enough that no memoization is needed. With hundreds of thousands of bookings this would need either proper memoization or a backend aggregation layer.

The search currently matches guest name and room number. Booking ID search would be the most natural addition for a production tool — front desk staff often have a booking reference number before they have the guest name.

---

## What I Would Do Differently With More Time

Add a timeline or Gantt view showing each room as a row and bookings as horizontal bars. This would make it immediately obvious which rooms have gaps between bookings and where the housekeeping team should focus.



Improve the search to highlight matching dates on the calendar when a guest is found, bridging the search and calendar tiers visually.

Add persistence using localStorage to remember the last viewed month and active filters across page reloads. A small quality-of-life improvement that costs almost nothing to implement.

---

This project was treated as a real product from day one, not just an assignment. Every feature decision was made by asking what would actually help a hotel front desk staff member do their job faster and with more confidence.
