import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { studentsApi } from "../api/studentsApi";
import StudentForm from "../components/StudentForm";

export default function EditStudentPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadStudent() {
      setStatus("loading");
      setError("");

      try {
        const data = await studentsApi.getById(id, {
          signal: controller.signal
        });
        setStudent(data);
        setStatus("data");
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(
          err.status === 404
            ? "Student nie istnieje."
            : err.message
        );
        setStatus("error");
      }
    }

    loadStudent();
    return () => controller.abort();
  }, [id]);

  async function handleUpdateStudent(payload) {
    await studentsApi.update(id, payload);
    navigate(`/students/${id}`);
  }

  if (status === "loading") {
    return <p>Ładowanie danych studenta...</p>;
  }

  if (status === "error") {
    return (
      <section>
        <p role="alert">{error}</p>
        <Link to="/students">Powrót do listy studentów</Link>
      </section>
    );
  }

  return (
    <section>
      <StudentForm
        initialValues={{
          fullName: student.fullName,
          email: student.email,
          city: student.city,
          fieldOfStudy: student.fieldOfStudy,
          year: student.year,
          active: student.active
        }}
        onSubmit={handleUpdateStudent}
        submitLabel="Zapisz zmiany"
      />

      <div style={{ marginTop: "12px" }}>
        <Link to={`/students/${id}`}>Anuluj i wróć do szczegółów</Link>
      </div>
    </section>
  );
}