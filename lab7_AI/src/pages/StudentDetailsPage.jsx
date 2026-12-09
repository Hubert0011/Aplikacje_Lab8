import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { studentsApi } from "../api/studentsApi";

export default function StudentDetailsPage() {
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

  if (status === "loading") return <p>Ładowanie...</p>;

  if (status === "error") {
    return (
      <section>
        <p role="alert">{error}</p>
        <Link to="/students">Powrót do listy studentów</Link>
      </section>
    );
  }

  return (
    <article>
      <h1>{student.fullName}</h1>
      <p><strong>E-mail:</strong> {student.email}</p>
      <p><strong>Miasto:</strong> {student.city}</p>
      <p><strong>Kierunek i rok:</strong> {student.fieldOfStudy}, rok {student.year}</p>
      <p><strong>Status:</strong> {student.active ? "aktywny" : "nieaktywny"}</p>
      <p><strong>ID:</strong> {student.id}</p>

      <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
        <button
          type="button"
          onClick={() => navigate(`/students/${student.id}/edit`)}
        >
          Edytuj
        </button>
        <Link to="/students">Powrót do listy</Link>
      </div>
    </article>
  );
}