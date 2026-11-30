import { Routes, Route } from "react-router-dom";

import Navbar from "./komponentit/navbar";
import Dashboard from "./sivut/Dashboard";
import Timer from "./sivut/Timer";
import Calendar from "./sivut/Calendar";
import Goals from "./sivut/Goals";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/timer" element={<Timer />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/goals" element={<Goals />} />
      </Routes>
    </>
  );
}

export default App;