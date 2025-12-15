import { CSSProperties } from "react";

const styles: { [key: string]: CSSProperties } = {
  // default styles for header, main panel, footer
  container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    width: "100vw",
    backgroundImage: 'url("/op_img.png")',
    backgroundSize: "cover",
    backgroundPosition: "center",
    margin: 0,
  },
  header: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "1rem 2rem",
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    color: "#fff",
    position: "relative",
    top: 0,
    left: 0,
    zIndex: 1000,
    height: "80px",
    boxSizing: "border-box",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    textDecoration: "none",
  },
  logoImg: {
    height: "4rem",
    width: "4rem",
  },
  brandText: {
    fontSize: "2rem",
    fontWeight: 700,
    display: "flex",
  },
  ed: {
    color: "#ff6600",
    fontWeight: "bold",
  },
  think: {
    color: "#fff",
    fontWeight: "bold",
  },
  searchBar: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#e66a2c",
    borderRadius: "20px",
    overflow: "hidden",
    height: "45px",
    margin: "0 1.5rem",
    width: "500px",
  },
  searchInput: {
    padding: "0 1rem",
    border: "none",
    outline: "none",
    fontSize: "1.1rem",
    width: "500px",
    color: "#fff",
    backgroundColor: "#e66a2c",
    fontWeight: "bold",
  },
  searchButton: {
    backgroundColor: "#e66a2c",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    fontSize: "0.9rem",
    borderRadius: "20px",
  },
  navLinks: {
    display: "flex",
    gap: "3rem",
    fontWeight: 600,
    fontSize: "2rem",
  },
  navLink: {
    color: "#fff",
    textDecoration: "none",
    padding: "0.5rem 1rem",
    transition: "color 0.2s ease",
    backgroundColor: "#000",
    fontSize: "2rem",
    fontWeight: "bold",
  },
  panel: {
    height: "90%",
    width: "90%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "center",
    padding: "2rem",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
  },
  footer: {
    position: "relative",
    bottom: "0",
    width: "100%",
    textAlign: "center",
    color: "#fff",
    fontSize: "0.85rem",
    textShadow: "1px 1px 2px rgba(0, 0, 0, 0.7)",
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    padding: "0.4rem 0",
    fontWeight: "bold",
  },
  
  // page-specific styles
  courseCard: {
    backgroundColor: "#e66a2c",
    color: "#fff",
    padding: "0.5rem",
    borderRadius: "6px",
    fontSize: "0.85rem",
    lineHeight: 1.2,
    display: "flex",
    flexDirection: "column",
    gap: "0.2rem",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.2)",
  },
  
  courseHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "0.3rem",
    flexWrap: "wrap",
  },
  
  courseTitle: {
    fontSize: "1.5rem",
    backgroundColor: "#b33000",
    borderRadius: "10px",
    fontWeight: "bold",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    padding: "0.3rem 0.5rem",
  },
  
  offerBadge: {
    backgroundColor: "limegreen",
    color: "#fff",
    fontSize: "1.5rem",
    fontWeight: "bold",
    padding: "0.1rem 0.4rem",
    borderRadius: "10px",
  },
  
  courseField: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    backgroundColor: "#b33000",
    borderRadius: "10px",
    whiteSpace: "nowrap",
    padding: "0.3rem 0.5rem",
  },
  
  courseDescription: {
    fontSize: "1rem",
    fontWeight: "bold",
    opacity: 0.9,
    padding: "0.3rem 0.5rem",
    backgroundColor: "#b33900",
  },
  
  courseDetailsRow1: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "1rem",
    fontWeight: "bold",
    padding: "0.3rem 0.5rem",
    backgroundColor: "#b34900",
  },

  courseDetailsRow2: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "1rem",
    fontWeight: "bold",
    padding: "0.3rem 0.5rem",
    backgroundColor: "#b35700",
  },
  
  coursePrice: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    textAlign: "right",
    marginTop: "0.3rem",
    padding: "0.3rem 0.5rem",
  },
  
  courseTopRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "0.3rem",
    padding: "0.3rem 0.5rem",
  },
  
  courseDetails: {
    fontSize: "1rem",
    fontWeight: "normal",
    display: "flex",
    flexDirection: "column",
    gap: "0.2rem",
    color: "#fff",
  },

  coursesContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.7rem",
    overflowY: "auto",
    maxHeight: "45vh",
    width: "60%",
    backgroundColor: "black",
    padding: "1rem",
    borderRadius: "8px",
  },
  
  cardContent: {
    position: "relative",
    zIndex: 2,
  },

  filterPanel: {
    display: "flex",
    gap: "1rem",
    alignItems: "center",
    marginTop: "1rem",
    padding: "0.7rem 0.5rem",
    borderRadius: "8px",
    width: "75%",
    justifyContent: "center",
  },
  
  dropdown: {
    padding: "0.5rem",
    borderRadius: "20px",
    border: "none",
    fontSize: "1.4rem",
    fontWeight: "bold",
    backgroundColor: "#e66a2c",
    color: "#fff",
  },
  
  datePicker: {
    padding: "0.5rem",
    borderRadius: "20px",
    border: "none",
    fontSize: "1.4rem",
    fontWeight: "bold",
    backgroundColor: "#e66a2c",
    color: "#fff",
  },

  enrollButton: {
    padding: "5px 5px",
    borderRadius: "5px",
    border: "none",
    color: "white",
    fontSize: "1.5rem",
    fontWeight: "bold",
    marginTop: "1px",
    transition: "background-color 0.3s ease",
  },
};

export default styles;
