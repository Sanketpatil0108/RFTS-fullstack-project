import { Route } from 'react-router-dom';
import './App.css';
import IncidentDetail from './Components/IncidentDetail';
import { Routes } from 'react-router-dom';
import { useState } from 'react';
import GlobalContext from './Components/GlobalContext';
import Dashboard from './Components/Dashboard';

function App() {

  //Global variable for context sharing
  const [userName, setUserName] = useState("John Doe");
  const [role , setRole] = useState("Teller");

  return (
    <GlobalContext.Provider value={{userName, role, setRole}}>
    <div>
      <Routes>
        <Route path="/Incident/:id" element={<IncidentDetail />} />
        <Route path="/*" element={<Dashboard />} />
      </Routes>
    </div>
    </GlobalContext.Provider>
  );
}

export default App;
