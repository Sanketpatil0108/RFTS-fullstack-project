import { Routes, Route } from "react-router-dom";
import {} from "@mui/material";
import Header from "./Header";
import Footer from "./Footer";
import Home from "./Home";
import CreateIncidentForm from "./CreateIncidentForm";
import Reports from "./Reports";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import React from "react";
import { useContext } from "react";
import GlobalContext from "./GlobalContext";

function Dashboard() {
    const {role} = useContext(GlobalContext);
    const navigate = useNavigate();

    return (
    <>
    <Header />
    <div style={{
        backgroundColor: '#095d77',
        textAlign: 'center',
        height: '50px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '20px',
        color: 'white',
        position: 'sticky',
        top: '50px',
        zIndex: 999,
    }}>
        <Button sx={{ fontSize: "20px" , color: '#ffffffe1' , cursor: "pointer"}} variant="text" onClick={() => navigate("/Home")}>Home</Button>
        {(role   === "Teller") && (
            <Button sx={{ fontSize: "20px" , color: '#ffffffe1' , cursor: "pointer"}} variant="text" onClick={() => navigate("/CreateIncidents")}>Create Incidents</Button>
        )}
        <Button sx={{ fontSize: "20px" , color: '#ffffffe1' , cursor: "pointer"}} variant="text" onClick={() => navigate("/Reports")}>Reports</Button>
    </div>
    <div class="workbench__content" style={{
        backgroundColor: '#ffffff',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        // height: 'calc(100vh - 100px)',
    }}>
        <div
            style={{
                backgroundColor: '#f15323',
                height: '15px',
                width: '100%',
                position: 'sticky',
                top: '100px',
                zIndex: 998,
            }}>
        </div>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Home" element={<Home />} />
            <Route
                path="/CreateIncidents"
                element={
                    role === "Teller" ? <CreateIncidentForm /> : <Home />
                }
            />
            <Route path="/Reports/*" element={<Reports />} />
        </Routes>
    </div>
    <Footer />
    </>
    )
}

export default Dashboard;