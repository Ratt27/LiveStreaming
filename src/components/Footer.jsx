import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>

        {/* Brand */}
        <div style={styles.section}>
          <h2 style={styles.logo}>LiveStreamX</h2>
          <p style={styles.text}>
            Seamless live streaming for classes, events, and collaboration.
          </p>
        </div>

        {/* Quick Links */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Quick Links</h3>
          <ul style={styles.list}>
            <li><a href="/" style={styles.link}>Home</a></li>
            <li><a href="/live" style={styles.link}>Live Sessions</a></li>
            <li><a href="/dashboard" style={styles.link}>Dashboard</a></li>
            <li><a href="/help" style={styles.link}>Help Center</a></li>
          </ul>
        </div>

        {/* Support */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Support</h3>
          <ul style={styles.list}>
            <li><a href="/privacy" style={styles.link}>Privacy Policy</a></li>
            <li><a href="/terms" style={styles.link}>Terms & Conditions</a></li>
            <li><a href="/report" style={styles.link}>Report an Issue</a></li>
            <li><a href="/contact" style={styles.link}>Contact Admin</a></li>
          </ul>
        </div>

        {/* Social */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Connect</h3>
          <div style={styles.social}>
            <span style={styles.icon}>🌐</span>
            <span style={styles.icon}>🐦</span>
            <span style={styles.icon}>📘</span>
            <span style={styles.icon}>📸</span>
          </div>
        </div>

      </div>

      <div style={styles.bottom}>
        © {new Date().getFullYear()} LiveStreamX. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

/* -------------------- Styles -------------------- */
const styles = {
  footer: {
    backgroundColor: "#0f172a",
    color: "#e5e7eb",
    padding: "40px 20px 20px",
    fontFamily: "system-ui, sans-serif",
  },

  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "30px",
    maxWidth: "1200px",
    margin: "0 auto",
  },

  section: {
    minWidth: "200px",
  },

  logo: {
    fontSize: "22px",
    color: "#38bdf8",
    marginBottom: "8px",
  },

  text: {
    fontSize: "14px",
    color: "#cbd5f5",
    lineHeight: "1.6",
  },

  heading: {
    fontSize: "16px",
    marginBottom: "12px",
    color: "#ffffff",
  },

  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },

  link: {
    display: "block",
    textDecoration: "none",
    color: "#cbd5f5",
    fontSize: "14px",
    marginBottom: "8px",
    transition: "color 0.2s",
  },

  social: {
    display: "flex",
    gap: "12px",
    fontSize: "20px",
    cursor: "pointer",
  },

  icon: {
    transition: "transform 0.2s",
  },

  bottom: {
    textAlign: "center",
    marginTop: "30px",
    paddingTop: "15px",
    borderTop: "1px solid #1e293b",
    fontSize: "13px",
    color: "#94a3b8",
  },
};
