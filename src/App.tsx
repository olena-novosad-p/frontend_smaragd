import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { PatientsList } from './pages/PatientsList';
import { PatientDetails } from './pages/PatientDetails';
import { PatientCreate } from './pages/PatientCreate';
import { PatientEdit } from './pages/PatientEdit';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/patients" element={<PatientsList />} />
        <Route path="/patients/new" element={<PatientCreate />} />
        <Route path="/patients/:id" element={<PatientDetails />} />
        <Route path="/patients/:id/edit" element={<PatientEdit />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


