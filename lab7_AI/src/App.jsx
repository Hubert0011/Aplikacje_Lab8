import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router";
import Header from "./components/Header";
import StudentsPage from "./pages/StudentsPage";
import StudentDetailsPage from "./pages/StudentDetailsPage";
import EditStudentPage from "./pages/EditStudentPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Header
          title="Panel studentów"
          subtitle="Aplikacja laboratoryjna React — integracja z REST API"
        />

        <nav style={{ marginBottom: "20px" }}>
          <NavLink to="/students">Studenci</NavLink>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/students" replace />} />
            <Route path="/students" element={<StudentsPage />} />
            <Route path="/students/:id" element={<StudentDetailsPage />} />
            <Route path="/students/:id/edit" element={<EditStudentPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}