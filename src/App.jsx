import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import StudentLayout from "./layouts/StudentLayout";
import Dashboard from "./pages/student/Dashboard";
import Grades from "./pages/student/Grades";
import Exams from "./pages/student/Exams";
import Requests from "./pages/student/Requests";

export default function App() {
  return (
    <Router>
      <Routes>

        <Route element={<StudentLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/grades" element={<Grades />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/requests" element={<Requests />} />
        </Route>

      </Routes>
    </Router>
  );
}