import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Routes>
      <Route
        path="/dashboard/:layer"
        element={<Dashboard />}
      />

      <Route
        path="*"
        element={<Navigate to="/dashboard/temp_c" />}
      />
    </Routes>
  );
}

export default App;