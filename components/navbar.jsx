function Navbar() {
  return (
    <nav
      className="sticky top-0 z-50 w-full h-16 flex items-center justify-between px-6"
      style={{
        backgroundColor: "#f9f9ff",
        borderBottom: "1px solid #c2c6d6",
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
      }}
    >
      {/* Left side: brand text */}
      <div className="flex items-center gap-2">
        <span
          className="text-lg font-bold"
          style={{
            color: "#0058be",
            fontFamily: "Inter, system-ui, sans-serif",
          }}
        >
          Guestara
        </span>
        <span
          className="text-lg font-semibold"
          style={{
            color: "#0058be",
            fontFamily: "Inter, system-ui, sans-serif",
          }}
        >
          Occupancy Calendar
        </span>
      </div>

      {/* Right side: dropdowns + icon buttons */}
      <div className="flex items-center gap-4">
        {/* Dropdowns */}
        <select
          className="text-xs px-3 py-1.5 rounded-lg cursor-pointer focus:outline-none"
          style={{
            backgroundColor: "#f0f3ff",
            border: "1px solid #c2c6d6",
            color: "#1E293B",
            fontWeight: "500",
          }}
        >
          <option value="all">All Statuses</option>
          <option value="confirmed">Confirmed</option>
          <option value="pending">Pending</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <select
          className="text-xs px-3 py-1.5 rounded-lg cursor-pointer focus:outline-none"
          style={{
            backgroundColor: "#f0f3ff",
            border: "1px solid #c2c6d6",
            color: "#1E293B",
            fontWeight: "500",
          }}
        >
          <option value="all">All Room Types</option>
          <option value="standard">Standard</option>
          <option value="deluxe">Deluxe</option>
          <option value="suite">Suite</option>
        </select>

        <select
          className="text-xs px-3 py-1.5 rounded-lg cursor-pointer focus:outline-none"
          style={{
            backgroundColor: "#f0f3ff",
            border: "1px solid #c2c6d6",
            color: "#1E293B",
            fontWeight: "500",
          }}
        >
          <option value="all">All Sources</option>
          <option value="expedia">Expedia</option>
          <option value="direct">Direct</option>
          <option value="booking">Booking.com</option>
        </select>

        {/* Icon buttons */}
        <div className="flex items-center gap-2">
          <button
            className="w-10 h-10 flex items-center justify-center rounded-full transition-colors cursor-pointer"
            style={{ backgroundColor: "transparent" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#dee8ff")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            <span
              className="material-symbols-outlined"
              style={{ color: "#424754" }}
            >
              filter_list
            </span>
          </button>

          <button
            className="w-10 h-10 flex items-center justify-center rounded-full transition-colors cursor-pointer"
            style={{ backgroundColor: "transparent" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#dee8ff")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            <span
              className="material-symbols-outlined"
              style={{ color: "#424754" }}
            >
              tune
            </span>
          </button>

          <button
            className="w-10 h-10 flex items-center justify-center rounded-full transition-colors cursor-pointer"
            style={{ backgroundColor: "transparent" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#dee8ff")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            <span
              className="material-symbols-outlined"
              style={{ color: "#3B82F6", fontVariationSettings: "'FILL' 1" }}
            >
              account_circle
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
