import React from "react";

function Footer() {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        backgroundColor: "#2f2f2f",
        color: "#ffffff",
        textAlign: "center",
        padding: "10px",
        fontSize: "15px",
        position: "fixed",
        bottom: 0,
        zIndex: 1000,
      }}
    >
      © {new Date().getFullYear()} RFTS | All rights reserved
    </div>
  );
}

export default Footer;