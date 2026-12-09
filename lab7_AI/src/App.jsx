import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router";
import Header from "./components/Header";
import StudentsPage from "./pages/StudentsPage";
import StudentDetailsPage from "./pages/StudentDetailsPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";

export default function App() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    document.title = `Panel studentów (${students.length})`;
  }, [students.length]);

  function addStudent(data) {
    setStudents((current) => [
      ...current,
      {
        ...data,
        active: data.active ?? true
      }
    ]);
  }

  function deleteStudent(id) {
    setStudents((current) => current.filter((student) => student.id !== id));
  }

  function toggleActive(id) {
    setStudents((current) =>
      current.map((student) =>
        student.id === id ? { ...student, active: !student.active } : student
      )
    );
  }

  function resetStudents() {
    setStudents([]);
  }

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
            <Route
              path="/students"
              element={
                <StudentsPage
                  students={students}
                  onAdd={addStudent}
                  onDelete={deleteStudent}
                  onToggleActive={toggleActive}
                  onReset={resetStudents}
                />
              }
            />
            <Route
              path="/students/:id"
              element={<StudentDetailsPage students={students} />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}