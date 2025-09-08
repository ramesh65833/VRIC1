import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./Components/Sidebar";
import Dashboard from "./Pages/Dashboard";
import Triggered from "./Pages/Triggered";

export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Sidebar />

        {/* Main content */}
        <main className="flex-1 bg-gradient-to-br from-[#f9fafc] via-[#eef2f8] to-[#e3e8f0] p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/triggers" element={<Triggered />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
