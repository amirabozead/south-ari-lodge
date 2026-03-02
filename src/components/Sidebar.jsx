import React, { useMemo, useState } from "react";
import {
  FaChartPie,
  FaCalendarAlt,
  FaBed,
  FaDollarSign,
  FaStore,
  FaMoneyBillWave,
  FaChartBar,
  FaChartLine,
  FaCog,
  FaLock,
  FaUnlock,
  FaSignOutAlt, // Ã¢Å“â€¦ Ã˜ÂªÃ™â€¦ Ã˜Â¥Ã˜Â¶Ã˜Â§Ã™ÂÃ˜Â© Ã˜Â£Ã™Å Ã™â€šÃ™Ë†Ã™â€ Ã˜Â© Ã˜Â§Ã™â€žÃ˜Â®Ã˜Â±Ã™Ë†Ã˜Â¬
} from "react-icons/fa";
import { secCanAccessPage } from "../utils/helpers";

const HOTEL_LOGO = "/logo.png";

export default function Sidebar({ page, setPage, currentUser, mobileNavOpen, setMobileNavOpen, onLogout }) {
  const [isLocked, setIsLocked] = useState(false);

  const sidebarStyle = useMemo(
    () => ({
      background: "linear-gradient(185deg, #0a4f5b 0%, #0f7d8a 45%, #2aa5b8 100%)",
      color: "#e8fcff",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      minHeight: "100vh",
      overflow: "hidden",
    }),
    []
  );

  const handleNav = (nextPage) => {
    if (isLocked) return;
    setPage(nextPage);
    // Close mobile menu on navigation
    if (setMobileNavOpen) setMobileNavOpen(false);
  };

  return (
    <aside className={`sidebar ${mobileNavOpen ? "sidebar--open" : ""}`} style={sidebarStyle}>
      {/* === Brand === */}
      <div
        style={{
          padding: "18px 16px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.14)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <img
          src={HOTEL_LOGO}
          alt="South Ari Lodge"
          style={{
            width: 88,
            height: 88,
            borderRadius: "50%",
            objectFit: "cover",
            background: "#ffffff",
            padding: 6,
            boxSizing: "border-box",
            border: "3px solid rgba(42, 165, 184, 0.28)",
            boxShadow: "0 0 0 2px rgba(42, 165, 184, 0.14)",
          }}
          onError={(e) => (e.target.style.display = "none")}
        />

        <div style={{ textAlign: "center", lineHeight: 1 }}>
          <div
            style={{
              fontSize: 26,
              fontFamily: "'Dancing Script', cursive",
              letterSpacing: "0.6px",
              fontWeight: 600,
              color: "#ffffff",
              textShadow: "0 2px 10px rgba(0, 0, 0, 0.35)",
              whiteSpace: "nowrap",
            }}
          >
            South Ari Lodge
          </div>

          <div
            style={{
              marginTop: 6,
              fontSize: 20,
              fontFamily: "'Dancing Script', cursive",
              fontWeight: 600,
              letterSpacing: "0.5px",
              color: "#d8f7fb",
              whiteSpace: "nowrap",
            }}
          >
            Maldive
          </div>
        </div>
      </div>

      {/* === Menu === */}
      <nav
        className="menu"
        style={{
          paddingTop: 12,
          paddingBottom: 12,
          flex: "1 1 auto",
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        {secCanAccessPage(currentUser, "dashboard") && (
          <SidebarItem
            icon={<FaChartPie />}
            label="Dashboard"
            active={page === "dashboard"}
            locked={isLocked}
            onClick={() => handleNav("dashboard")}
          />
        )}

        {secCanAccessPage(currentUser, "reservations") && (
          <SidebarItem
            icon={<FaCalendarAlt />}
            label="Reservations"
            active={page === "reservations"}
            locked={isLocked}
            onClick={() => handleNav("reservations")}
          />
        )}

        {secCanAccessPage(currentUser, "rooms") && (
          <SidebarItem
            icon={<FaBed />}
            label="Rooms"
            active={page === "rooms"}
            locked={isLocked}
            onClick={() => handleNav("rooms")}
          />
        )}

        {secCanAccessPage(currentUser, "revenue") && (
          <SidebarItem
            icon={<FaMoneyBillWave />}
            label="Revenue Center"
            active={page === "revenue"}
            locked={isLocked}
            onClick={() => handleNav("revenue")}
          />
        )}

        {secCanAccessPage(currentUser, "dailyRate") && (
          <SidebarItem
            icon={<FaChartLine />}
            label="Rate Analysis"
            active={page === "dailyRate"}
            locked={isLocked}
            onClick={() => handleNav("dailyRate")}
          />
        )}

        {secCanAccessPage(currentUser, "store") && (
          <SidebarItem
            icon={<FaStore />}
            label="Store"
            active={page === "store"}
            locked={isLocked}
            onClick={() => handleNav("store")}
          />
        )}

        {secCanAccessPage(currentUser, "expenses") && (
          <SidebarItem
            icon={<FaMoneyBillWave />}
            label="Expenses"
            active={page === "expenses"}
            locked={isLocked}
            onClick={() => handleNav("expenses")}
          />
        )}

        {secCanAccessPage(currentUser, "reports") && (
          <SidebarItem
            icon={<FaChartBar />}
            label="Reports"
            active={page === "reports"}
            locked={isLocked}
            onClick={() => handleNav("reports")}
          />
        )}

        {secCanAccessPage(currentUser, "settings") && (
          <SidebarItem
            icon={<FaCog />}
            label="Settings"
            active={page === "settings"}
            locked={isLocked}
            onClick={() => handleNav("settings")}
          />
        )}
      </nav>

      {/* === Bottom User Card (Compact Layout) === */}
      {currentUser && (
        <div style={{ padding: "12px 12px 16px" }}>
          <div
            style={{
              borderRadius: 16,
              padding: 12,
              background: "rgba(15, 125, 138, 0.14)",
              border: "1px solid rgba(160, 238, 255, 0.3)",
              boxShadow: "0 16px 26px rgba(0,0,0,0.22)",
              backdropFilter: "blur(6px)",
            }}
          >
            {/* Ã˜Â§Ã™â€žÃ˜ÂµÃ™Â Ã˜Â§Ã™â€žÃ˜Â¹Ã™â€žÃ™Ë†Ã™Å : Ã˜Â¨Ã™Å Ã˜Â§Ã™â€ Ã˜Â§Ã˜Âª Ã˜Â§Ã™â€žÃ™â€¦Ã˜Â³Ã˜ÂªÃ˜Â®Ã˜Â¯Ã™â€¦ (Ã™Å Ã˜Â³Ã˜Â§Ã˜Â±) + Ã˜Â§Ã™â€žÃ˜Â£Ã˜Â²Ã˜Â±Ã˜Â§Ã˜Â± (Ã™Å Ã™â€¦Ã™Å Ã™â€ ) */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
              
              {/* Ã™â€šÃ˜Â³Ã™â€¦ Ã˜Â¨Ã™Å Ã˜Â§Ã™â€ Ã˜Â§Ã˜Âª Ã˜Â§Ã™â€žÃ™â€¦Ã˜Â³Ã˜ÂªÃ˜Â®Ã˜Â¯Ã™â€¦ */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0, flex: 1 }}>
                <div
                  style={{
                    width: 40, 
                    height: 40,
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: 950,
                    color: "#0a2530",
                    background: "linear-gradient(135deg, #a5f3fc 0%, #2aa5b8 100%)",
                    boxShadow: "0 8px 14px rgba(0,0,0,0.15)",
                    flexShrink: 0,
                    fontSize: 16,
                  }}
                >
                  {currentUser.name ? currentUser.name[0].toUpperCase() : "U"}
                </div>

                <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 950,
                      color: "#fff",
                      lineHeight: 1.1,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {currentUser.name || "Admin"}
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 800, color: "rgba(254, 243, 199, 0.95)" }}>
                    {currentUser.role || "Manager"}
                  </span>
                </div>
              </div>

              {/* Ã™â€šÃ˜Â³Ã™â€¦ Ã˜Â§Ã™â€žÃ˜Â£Ã˜Â²Ã˜Â±Ã˜Â§Ã˜Â±: Ã˜Â§Ã™â€žÃ™â€šÃ™ÂÃ™â€ž + Ã˜Â§Ã™â€žÃ˜Â®Ã˜Â±Ã™Ë†Ã˜Â¬ Ã˜Â¨Ã˜Â¬Ã˜Â§Ã™â€ Ã˜Â¨ Ã˜Â¨Ã˜Â¹Ã˜Â¶ */}
              <div style={{ display: "flex", gap: 6 }}> 
                
                {/* 1. Ã˜Â²Ã˜Â± Ã˜Â§Ã™â€žÃ™â€šÃ™ÂÃ™â€ž */}
                <button
                  onClick={() => setIsLocked((v) => !v)}
                  title={isLocked ? "Unlock Navigation" : "Lock Navigation"}
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    border: "1px solid rgba(160, 238, 255, 0.34)",
                    background: "rgba(42, 165, 184, 0.32)",
                    color: "#fff",
                    cursor: "pointer",
                    display: "grid",
                    placeItems: "center",
                    fontSize: 14,
                    transition: "0.2s",
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = "rgba(42, 165, 184, 0.62)"}
                  onMouseOut={(e) => e.currentTarget.style.background = "rgba(42, 165, 184, 0.32)"}
                >
                  {isLocked ? <FaLock /> : <FaUnlock />}
                </button>

                {/* 2. Ã˜Â²Ã˜Â± Ã˜Â§Ã™â€žÃ˜Â®Ã˜Â±Ã™Ë†Ã˜Â¬ (Ã™â€¦Ã˜Â¯Ã™â€¦Ã˜Â¬) */}
                <button
                  onClick={onLogout}
                  title="Logout"
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    border: "1px solid rgba(160, 238, 255, 0.42)",
                    background: "rgba(15, 125, 138, 0.6)",
                    color: "#e8fcff",
                    cursor: "pointer",
                    display: "grid",
                    placeItems: "center",
                    fontSize: 15,
                    transition: "all 0.2s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = "rgba(42, 165, 184, 0.95)";
                    e.currentTarget.style.color = "white";
                    e.currentTarget.style.borderColor = "rgba(160, 238, 255, 0.35)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = "rgba(15, 125, 138, 0.6)";
                    e.currentTarget.style.color = "#e8fcff";
                    e.currentTarget.style.borderColor = "rgba(160, 238, 255, 0.42)";
                  }}
                >
                  <FaSignOutAlt />
                </button>
              </div>
            </div>

            {/* Navigation status row */}
            <div
              style={{
                marginTop: 10,
                borderRadius: 10,
                padding: "8px 10px",
                background: "rgba(15, 125, 138, 0.35)",
                border: "1px solid rgba(160, 238, 255, 0.22)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 900, color: "rgba(232, 252, 255, 0.95)" }}>Navigation</span>
              <span style={{ fontSize: 13, fontWeight: 950, color: "#fff", opacity: 0.9 }}>
                {isLocked ? "Locked" : "Unlocked"}
              </span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

function SidebarItem({ icon, label, active, onClick, locked }) {
  return (
    <button
      className={`menu-item ${active ? "active" : ""}`}
      onClick={onClick}
      disabled={locked}
      title={locked ? "Navigation is locked" : label}
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 16px",
        border: "none",
        cursor: locked ? "not-allowed" : "pointer",
        background: active ? "rgba(42, 165, 184, 0.24)" : "transparent",
        color: "#f8fafc",
        borderRadius: 16,
        margin: "3px 12px",
        fontWeight: 500,
        textAlign: "left",
        boxShadow: active ? "0 12px 22px rgba(42, 165, 184, 0.24)" : "none",
        outline: "none",
        opacity: locked ? 0.75 : 1,
      }}
    >
      <span style={{ opacity: active ? 1 : 0.92, fontSize: 22, display: "inline-flex" }}>{icon}</span>

      <span
        style={{
          fontSize: 20,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          letterSpacing: 0.1,
        }}
      >
        {label}
      </span>
    </button>
  );
}


