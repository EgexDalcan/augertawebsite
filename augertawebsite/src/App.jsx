import './App.css';
import { Routes, Route } from "react-router-dom";
import Navbar from "./modules/navbar/Navbar";
import HomePage from "./pages/homepage/HomePage";
import MonitoringPage from "./pages/monitoring/MonitoringPage";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/monitoring" element={<MonitoringPage />} />
      </Routes>
    </>
  );
};

export default App;
