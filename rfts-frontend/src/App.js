import { Route } from 'react-router-dom';
import './App.css';
import IncidentDetail from './Components/IncidentDetail';
import { Routes } from 'react-router-dom';

import Dashboard from './Components/Dashboard';

function App() {

  //Global sesion variables 
  return (
    <div>
      <Routes>
        <Route path="/Incident/:id" element={<IncidentDetail />} />
        <Route path="/*" element={<Dashboard />} />
      </Routes>
    </div>
  );
}

export default App;
