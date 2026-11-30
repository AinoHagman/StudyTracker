import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h1>StudyTracker</h1>
      <Link to="/">Dashboard</Link> |{" "}
      <Link to="/Timer">Timer</Link> |{" "}
      <Link to="/Calendar">Calendar</Link> |{" "}
      <Link to="/Goals">Goals</Link>
    </nav>
  );
}

export default Navbar;