import { Routes, Route } from "react-router-dom";
import {} from "@mui/material";
import Header from "./Header";
import Footer from "./Footer";
import Home from "./Home";
import CreateIncidentForm from "./CreateIncidentForm";
import Reports from "./Reports";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();

    return (
    <>
    <Header />
    <div style={{
        backgroundColor: '#80d9f0',
        textAlign: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '25px',
    }}>
        <Button sx={{ fontSize: "25px" , color: '#292930e1' , cursor: "pointer"}} variant="text" onClick={() => navigate("/Home")}>Home</Button>
        <Button sx={{ fontSize: "25px" , color: '#292930e1' , cursor: "pointer"}} variant="text" onClick={() => navigate("/CreateIncidents")}>Create Incidents</Button>
        <Button sx={{ fontSize: "25px" , color: '#292930e1' , cursor: "pointer"}} variant="text" onClick={() => navigate("/Reports")}>Reports</Button>
    </div>
    <div class="workbench__content" style={{
        backgroundColor: '#5ce9b3',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        height: 'calc(100vh - 100px)',
    }}>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Home" element={<Home />} />
            <Route path="/CreateIncidents" element={<CreateIncidentForm />} />
            <Route path="/Reports/*" element={<Reports />} />
        </Routes>
    </div>
    <Footer />
    </>
    )
}

export default Dashboard;