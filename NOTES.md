# Notes

This file explains the product decisions, trade-offs, and things I would do differently with more time.

---

## Open Scope Features — Why These Were Chosen

**Stats Strip** — Month level metrics are the first thing a hotel manager checks when they open the dashboard. Revenue is recognized on checkout date rather than check-in because that is when the payment is actually collected. The stats update with month navigation so you can compare any month historically, not just the current one.

**Search Bar** — Front desk staff need to answer guest enquiries instantly. A guest calls and asks about their booking — the search bar gives the answer in seconds without navigating the calendar. Results appear in an overlay so the calendar context is never lost. The search currently matches guest name and room number.The search feature was intentionally designed around a click-to-reveal pattern rather than live calendar highlighting while typing. The assignment suggested highlighting matching dates on the calendar as the user searches. After thinking about the actual front desk workflow I decided against this approach.
Highlighting on every keystroke creates visual noise — the calendar flickers with every character typed while the user is still forming their search query. A front desk person searching for a guest during a busy check-in moment does not need the calendar changing in real time. They need to find the booking fast and see its details clearly.
Instead the search works in two stages. Typing shows a results list in an overlay. Clicking a result replaces the list with a focused detail card showing the complete booking information — room number, dates, nights, guests, source, amount, and status — all in one place. A back button returns to the results list without losing the search query.
This pattern is more focused, less noisy, and matches how a front desk person actually thinks: find the guest first, then look at their details. The calendar is for availability planning, not for confirming a specific guest's booking information.

**All Bookings Table with Pagination** — I invented this feature because a hotel with hundreds of bookings needs a way to browse and filter everything without breaking the UI. Ten entries per page keeps the page performant even with large datasets. The status, room type, and source filters apply to this table, not the heatmap.

**Three Tier Information Architecture** — This was the most important product decision. The app is separated into three distinct views, each answering a different question. The heatmap answers how full are we on a given day. The sidebar answers who is staying during these specific dates. The all bookings table answers let me find or manage a specific booking. This separation prevents information overload — each tier has one job and does it well.

**Skeleton Loading state** — Used react-loading-skeleton for the loading state which is the morder way of handling the loading rather than a simple spinner. The assignment restricted calendar, date manipulation, and drag-and-drop libraries. Skeleton loading does not fall under any of these restrictions and using a well maintained library for a UI pattern like this is standard practice.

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

## What I Would Build With More Time

The current implementation is entirely client side by design — the assignment required it. But thinking about this as a real production hotel management system, here is what the full stack architecture would look like and why.

---

**Authentication and Role Based Access**

The current app has no auth. In production a hotel has multiple staff roles with different needs and different levels of access. I would implement JWT based authentication with httpOnly cookies for token storage. httpOnly cookies are deliberately chosen over localStorage because they are not accessible via JavaScript — this protects against XSS attacks which are a real concern in a multi-user operations tool.

Three roles with separate dashboards:

**Front Desk Staff**
- Read only access to the occupancy calendar and booking search
- Can view booking details and check in or check out a guest
- Cannot modify pricing, create bookings from scratch, or access financial data
- Their dashboard is exactly what this assignment builds — fast, focused, operational

**Manager**
- Full access to everything front desk sees
- Additionally sees the full stats strip with revenue data
- Can confirm, cancel, or modify bookings
- Can access historical data across multiple months
- Sees a revenue breakdown by room type and source which leads to better admistrative decision

**Admin**
- Full system access
- Can create and manage staff accounts
- Can configure room inventory — add, remove, or modify rooms
- Can set pricing per room type and season
- Can export full financial reports

Role based access would be enforced both on the frontend via protected routes and on the backend via middleware. Frontend protection alone is never sufficient — a user can always bypass client side checks.

---

**Backend — Node.js with Express**

I would choose Node.js with Express for the backend because:
- The frontend is already JavaScript — same language across the stack reduces context switching
- Express is lightweight and gives full control over middleware, routing, and error handling

The API would follow REST conventions with these core endpoints:

```
POST   /auth/login
POST   /auth/logout
GET    /auth/me

GET    /bookings
GET    /bookings/:id
POST   /bookings
PATCH  /bookings/:id
DELETE /bookings/:id

GET    /rooms
POST   /rooms
PATCH  /rooms/:id

GET    /stats/monthly
GET    /stats/occupancy
```

---

**Database — PostgreSQL**

I would choose PostgreSQL over MongoDB for this use case because:
- Booking data is highly relational — rooms, guests, bookings, staff all reference each other
- SQL gives us joins, aggregations, and window functions which are perfect for occupancy and revenue calculations
- ACID compliance matters for a financial system — a booking creation and payment record should be atomic
- MongoDB's flexibility is not needed here — the schema is well defined and stable

Key tables:
- `rooms` — room number, type, floor, base price, status
- `guests` — name, contact, ID proof, preferences
- `bookings` — guest ID, room ID, check in, check out, status, source, amount
- `staff` — name, role, email, hashed password
- `audit_log` — every state change on a booking with timestamp and staff ID

**Indexing strategy:**
- Index on `bookings.checkIn` and `bookings.checkOut` — the occupancy query runs on every calendar render
- Composite index on `bookings.roomId + bookings.status` — room availability lookups
- Index on `bookings.guestName` — search queries
- Index on `bookings.checkOut + bookings.status` — monthly revenue aggregation

Without these indexes the occupancy calculation would do a full table scan on every calendar navigation. With 50,000 bookings across 5 years that becomes a serious performance problem.

---

**Occupancy Calculation — Move to the Backend**

Currently the occupancy map is built client side by looping through all bookings. This works for 200 bookings but would break at scale.

In production I would move this to a SQL aggregation query

A single query replaces the entire client side occupancy map calculation. The database handles the heavy lifting, returns only the data the calendar needs, and scales to millions of bookings without any frontend changes.

---

**Real Time Updates**

A hotel front desk has multiple staff members working simultaneously. If one staff member checks in a guest the other terminals should see that update immediately without refreshing.

I would add WebSocket support using Socket.io. When a booking status changes the server emits a `booking:updated` event to all connected clients. The frontend listens and updates the occupancy map and sidebar in real time.

This is especially important for the heatmap — if two staff members are looking at the same calendar and one confirms a booking the other should see the color change immediately.

---

**Why These Choices Genuinely Take More Than 7 Days**

Getting authentication right — not just working but secure — takes time. httpOnly cookies, refresh token rotation, CSRF protection, rate limiting on the login endpoint, secure password hashing with bcrypt and proper salt rounds — each of these is a decision with security implications.

Database schema design done properly requires thinking about data that does not exist yet. A guest table designed today should handle loyalty programs, multiple contact numbers, and ID verification requirements that might be added in six months.

Indexing strategy requires load testing with realistic data volumes. An index that helps at 1,000 rows might not be the right index at 1,000,000 rows.

These are not features you add. They are foundations you get right.