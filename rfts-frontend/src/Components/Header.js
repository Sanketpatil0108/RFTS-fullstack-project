import { MenuItem, Select, Button } from "@mui/material";
import { useContext} from "react";
import GlobalContext from "./GlobalContext";

function Header() {

    const {role , setRole, userName,} = useContext(GlobalContext);
    //const  [role, setRole] = useState(sessionStorage.getItem("userRole") || "Teller");
    
    const handleRoleChange = (event) => {
        setRole(event.target.value);
        //sessionStorage.setItem("userRole", event.target.value);
        console.log("Selected role:", event.target.value);
    }

  return (
    <div
      style={{
        backgroundColor: "#a6a4c0",
        color: "#0a0000",
        height: "50px",
        fontSize: "18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 15px",
        fontWeight: "bold",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* LEFT: Logo + Title */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <img src="/logo.png" alt="Logo" style={{ height: "30px" }} />
        <span>RFTS - Incident Management System</span>
      </div>

      {/* RIGHT: Role + Logout */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{color:"#2e2929"}}>{userName}</span>
        <span>Role:</span>
        <Select
          value={role}
          onChange={handleRoleChange}
          size="small"
          style={{ color: "black", width: "140px", height: "25px", }}
        >
          <MenuItem value="Teller" style={{ color: "black" }}>
            Teller
          </MenuItem>
          <MenuItem value="Internal Reviewer" style={{ color: "black" }}>
            Internal Reviewer
          </MenuItem>
          <MenuItem value="BSA Reviewer" style={{ color: "black" }}>
            BSA Reviewer
          </MenuItem>
          <MenuItem value="Risk Compliance Department" style={{ color: "black" }}>
            Risk Compliance
          </MenuItem>
        </Select>

        <Button
          sx={{
            backgroundColor: "#17837d",
            color: "white",
            size: "small",
            fontSize: "10px",
            borderRadius: "5px",
            padding: "5px 10px",
            cursor: "pointer",
            border: "none",
            '&:hover': {
              backgroundColor: "#a73030",
            }
          }}
          onClick={() => {
          }}
        >
          Logout
        </Button>
      </div>
    </div>
  );
}

export default Header;