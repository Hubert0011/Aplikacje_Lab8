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
  const [actionError, setActionError] = useState("");
  const [pendingIds, setPendingIds] = useState([]);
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
    setActionError("");
    await studentsApi.create(payload);
    setReloadKey((value) => value + 1);
  }

  async function handleToggleActive(student) {
    if (pendingIds.includes(student.id)) return;
    setActionError("");
    setPendingIds((prev) => [...prev, student.id]);

    try {
      const updated = await studentsApi.patch(student.id, {
        active: !student.active
      });
      setPageData((prev) => ({
        ...prev,
        items: prev.items.map((item) =>
          item.id === student.id ? updated : item
        )
      }));
    } catch (err) {
      if (err.status === 404) {
        setActionError("Student nie istnieje lub został już usunięty.");
        setReloadKey((value) => value + 1);
      } else {
        setActionError(err.message || "Nie udało się zmienić statusu studenta.");
      }
    } finally {
      setPendingIds((prev) => prev.filter((id) => id !== student.id));
    }
  }

  async function handleDelete(student) {
    if (pendingIds.includes(student.id)) return;
    setActionError("");
    setPendingIds((prev) => [...prev, student.id]);

    try {
      await studentsApi.remove(student.id);
      setReloadKey((value) => value + 1);
    } catch (err) {
      if (err.status === 404) {
        setActionError("Student został już wcześniej usunięty.");
        setReloadKey((value) => value + 1);
      } else {
        setActionError(err.message || "Nie udało się usunąć studenta.");
      }
    } finally {
      setPendingIds((prev) => prev.filter((id) => id !== student.id));
    }
  }

  function handleSelect(id) {
    navigate(`/students/${id}`);
  }

  return (
    <section>
      <StudentForm onSubmit={handleAddStudent} submitLabel="Dodaj studenta" />

      {actionError && (
        <p role="alert" style={{ color: "#ff6b6b", marginBottom: "12px" }}>
          {actionError}
        </p>
      )}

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
          pendingIds={pendingIds}
          onSelect={handleSelect}
          onToggleActive={handleToggleActive}
          onDelete={handleDelete}
        />
      )}
    </section>
  );
}