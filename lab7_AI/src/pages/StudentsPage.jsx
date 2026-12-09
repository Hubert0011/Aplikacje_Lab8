import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { studentsApi } from "../api/studentsApi";
import StudentForm from "../components/StudentForm";
import StudentFilters from "../components/StudentFilters";
import StudentList from "../components/StudentList";

const INITIAL_FILTERS = {
  q: "",
  city: "",
  active: "",
  sort: "id",
  order: "asc",
  page: 1,
  limit: 5
};

export default function StudentsPage() {
  const navigate = useNavigate();

  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [pageData, setPageData] = useState({
    items: [],
    page: 1,
    limit: INITIAL_FILTERS.limit,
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

      const params = new URLSearchParams();
      params.set("page", String(filters.page));
      params.set("limit", String(filters.limit));

      if (filters.q.trim()) {
        params.set("q", filters.q.trim());
      }
      if (filters.city.trim()) {
        params.set("city", filters.city.trim());
      }
      if (filters.active === "true" || filters.active === "false") {
        params.set("active", filters.active);
      }
      if (filters.sort) {
        params.set("sort", filters.sort);
      }
      if (filters.order) {
        params.set("order", filters.order);
      }

      try {
        const data = await studentsApi.list(`?${params.toString()}`, {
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
  }, [filters, reloadKey]);

  function handleFilterChange(name, value) {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
      page: 1
    }));
  }

  function handleResetFilters() {
    setFilters(INITIAL_FILTERS);
  }

  function handlePageChange(newPage) {
    setFilters((prev) => ({
      ...prev,
      page: newPage
    }));
  }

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
      if (pageData.items.length === 1 && filters.page > 1) {
        setFilters((prev) => ({ ...prev, page: prev.page - 1 }));
      } else {
        setReloadKey((value) => value + 1);
      }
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

      <StudentFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        onReset={handleResetFilters}
      />

      {actionError && (
        <p role="alert" style={{ color: "#ff6b6b", marginBottom: "12px" }}>
          {actionError}
        </p>
      )}

      <div style={{ marginBottom: "12px" }}>
        <strong>Liczba studentów:</strong> {pageData.total} |{" "}
        <strong>Strona:</strong> {pageData.page} z {Math.max(1, pageData.pages)}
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
        <p>Brak studentów spełniających podane kryteria.</p>
      )}

      {status === "data" && pageData.items.length > 0 && (
        <>
          <StudentList
            students={pageData.items}
            pendingIds={pendingIds}
            onSelect={handleSelect}
            onToggleActive={handleToggleActive}
            onDelete={handleDelete}
          />

          <div
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              alignItems: "center",
              marginTop: "20px"
            }}
          >
            <button
              type="button"
              disabled={pageData.page <= 1}
              onClick={() => handlePageChange(pageData.page - 1)}
            >
              Poprzednia
            </button>

            <span>
              Strona {pageData.page} z {Math.max(1, pageData.pages)}
            </span>

            <button
              type="button"
              disabled={pageData.page >= pageData.pages}
              onClick={() => handlePageChange(pageData.page + 1)}
            >
              Następna
            </button>
          </div>
        </>
      )}
    </section>
  );
}