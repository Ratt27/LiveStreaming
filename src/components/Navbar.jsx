import React from "react";

const Navbar = () => {
  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>

        {/* Logo */}
        <div style={styles.logoSection}>
          <span style={styles.logo}>🎥</span>
          <span style={styles.brand}>LiveStreamX</span>
        </div>

        {/* Nav Links */}
        <ul style={styles.navLinks}>
          <li><a href="/" style={styles.link}>Home</a></li>
          <li><a href="/live" style={styles.link}>Live</a></li>
          <li><a href="/dashboard" style={styles.link}>Dashboard</a></li>
          <li><a href="/about" style={styles.link}>About</a></li>
        </ul>

        {/* Actions */}
        <div style={styles.actions}>
          <button style={styles.joinBtn}>Join Live</button>
          <div style={styles.avatar}>U</div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;

/* -------------------- Styles -------------------- */
const styles = {
  navbar: {
    position: "sticky",
    top: 0,
    zIndex: 1000,
    backgroundColor: "#020617",
    borderBottom: "1px solid #1e293b",
    padding: "12px 20px",
    fontFamily: "system-ui, sans-serif",
  },

  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },

  logoSection: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#38bdf8",
    fontSize: "20px",
    fontWeight: 600,
  },

  logo: {
    fontSize: "22px",
  },

  brand: {
    color: "#e5e7eb",
  },

  navLinks: {
    listStyle: "none",
    display: "flex",
    gap: "22px",
    margin: 0,
    padding: 0,
  },

  link: {
    textDecoration: "none",
    color: "#cbd5f5",
    fontSize: "14px",
    transition: "color 0.2s",
  },

  actions: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },

  joinBtn: {
    backgroundColor: "#38bdf8",
    color: "#020617",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: 500,
  },

  avatar: {
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    backgroundColor: "#1e293b",
    color: "#e5e7eb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
  },
};
