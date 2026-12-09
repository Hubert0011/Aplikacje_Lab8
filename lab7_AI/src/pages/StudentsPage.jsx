import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { studentsApi } from "../api/studentsApi";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";

export default function StudentsPage() {
  const navigate = useNavigate();

  const [pageData, setPageData] = useState({
    items: [],
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  });
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadStudents() {
      setStatus("loading");
      setError("");

      try {
        const data = await studentsApi.list("?page=1&limit=10", {
          signal: controller.signal
        });
        setPageData(data);
        setStatus("data");
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message);
        setStatus("error");
      }
    }

    loadStudents();
    return () => controller.abort();
  }, [reloadKey]);

  async function handleAddStudent(payload) {
    await studentsApi.create(payload);
    setReloadKey((value) => value + 1);
  }

  function handleSelect(id) {
    navigate(`/students/${id}`);
  }

  return (
    <section>
      <StudentForm onSubmit={handleAddStudent} submitLabel="Dodaj studenta" />

      <div style={{ marginBottom: "12px" }}>
        <strong>Liczba studentów:</strong> {pageData.total} |{" "}
        <strong>Strona:</strong> {pageData.page} z {pageData.pages}
      </div>

      {status === "loading" && <p>Ładowanie studentów...</p>}

      {status === "error" && (
        <section role="alert">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => setReloadKey((value) => value + 1)}
          >
            Spróbuj ponownie
          </button>
        </section>
      )}

      {status === "data" && pageData.items.length === 0 && (
        <p>Brak studentów w bazie danych.</p>
      )}

      {status === "data" && pageData.items.length > 0 && (
        <StudentList
          students={pageData.items}
          onSelect={handleSelect}
        />
      )}
    </section>
  );
}