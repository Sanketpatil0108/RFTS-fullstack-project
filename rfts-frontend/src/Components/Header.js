import { MenuItem, Select } from "@mui/material";
import { useEffect, useState } from "react";

function Header() {

    const  [role, setRole] = useState(sessionStorage.getItem("userRole") || "Teller");
    
    const handleRoleChange = (event) => {
        setRole(event.target.value);
        sessionStorage.setItem("userRole", event.target.value);
        console.log("Selected role:", event.target.value);
    }
    // useEffect(() => {
    //     sessionStorage.setItem("userRole", role);
    // }, [role]);

  return (
    <div
      style={{
        backgroundColor: "#1c0ee0e1",
        color: "#ffffff",
        height: "50px",
        fontSize: "18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 15px",
      }}
    >
      {/* LEFT: Logo + Title */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <img src="/logo.png" alt="Logo" style={{ height: "30px" }} />
        <span>RFTS - Incident Management System</span>
      </div>

      {/* RIGHT: Role + Logout */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <Select
          value={role}
          onChange={handleRoleChange}
          size="small"
          style={{ color: "white", width: "140px", height: "25px", }}
        >
          <MenuItem value="Teller" style={{ color: "black" }}>
            Teller
          </MenuItem>
          <MenuItem value="Internal Reviewer" style={{ color: "black" }}>
            Internal Reviewer
          </MenuItem>
        </Select>

        <button
          style={{
            backgroundColor: "#d41717",
            color: "white",
            borderRadius: "8px",
            padding: "5px 10px",
            cursor: "pointer",
            border: "none",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Header;