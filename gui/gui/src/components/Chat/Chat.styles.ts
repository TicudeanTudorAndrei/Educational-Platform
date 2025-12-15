import { CSSProperties } from "react";

const styles: { [key: string]: CSSProperties } = {
    chatContainer: {
      position: "fixed",
      bottom: "190px",
      right: "28px",
      width: "300px",
      height: "442px",
      backgroundColor: "#000",
      boxShadow: "0 0 10px rgba(0, 0, 0, 0.2)",
      borderRadius: "10px",
      display: "flex",
      flexDirection: "column",
    },
    chatBox: {
      flex: 1,
      padding: "10px",
      overflowY: "scroll",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      backgroundColor: "#000",
      borderRadius: "10px",
    },
    userMessage: {
      backgroundColor: "#e66a2c",
      padding: "2px",
      marginBottom: "5px",
      fontWeight: "bold",
      borderRadius: "10px",
    },
    botMessage: {
      backgroundColor: "#b33000",
      padding: "2px",
      marginBottom: "10px",
      borderRadius: "10px",
    },
    chatInputContainer: {
      display: "flex",
      padding: "10px",
      borderTop: "1px solid #e66a2c",
      backgroundColor: "#e66a2c",
      borderRadius: "10px",
    },
    chatInput: {
      flex: 1,
      padding: "8px",
      border: "1px solid #e66a2c",
      fontWeight: "bold",
      borderRadius: "10px",
    },
    sendButton: {
      marginLeft: "10px",
      padding: "8px",
      backgroundColor: "limegreen",
      color: "#fff",
      border: "none",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "bold",
    },
  };
  
  export default styles;