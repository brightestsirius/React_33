import { useState } from "react";
import Dashboard from "./components/Dashboard/Dashboard";
import User from "./components/User/User";

export default function App() {
  const [showDasboard, setShowDashboard] = useState(true);
  const [showUser, setShowUser] = useState(true);

  return (
    <>
      <button onClick={() => setShowDashboard((prevState) => !prevState)}>
        {showDasboard ? `Remove` : `Show`} Dashboard Component
      </button>
      <hr></hr>
      {showDasboard && <Dashboard />}

      {/* <button onClick={() => setShowUser((prevState) => !prevState)}>
        {showUser ? `Remove` : `Show`} User Component
      </button>
      {showUser && <User />} */}
    </>
  );
}
