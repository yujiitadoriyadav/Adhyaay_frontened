import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import ScrollToTop from "./components/ScrollToTop";
import CounsellorInfo from './pages/CounsellorInfo';
import Appointment from './pages/Appointment';

const Home = lazy(() => import('./pages/Home'));
const ManagementTeam = lazy(() => import('./pages/ManagementTeam'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Router>
        <ScrollToTop /> {/* <- add this here */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ManagementTeam" element={<ManagementTeam />} />
           <Route path="/counsellor-info" element={<CounsellorInfo />} />
         <Route path="/appointment" element={<Appointment />} />
        </Routes>
      </Router>
    </Suspense>
  );
}

export default App;
