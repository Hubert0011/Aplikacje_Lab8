import { useState } from "react";
import StudentSummary from "../components/StudentSummary";
import StudentFilters from "../components/StudentFilters";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";
import StudentDetails from "../components/StudentDetails";
import { filterStudents } from "../utils/studentFilters";

export default function StudentsPage({
  students,
  onAdd,
  onDelete,
  onToggleActive,
  onReset
}) {
  const [selectedId, setSelectedId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [fieldOfStudy, setFieldOfStudy] = useState("");
  const [sort, setSort] = useState("fullName");
  const [order, setOrder] = useState("asc");

  function handleAdd(data) {
    onAdd(data);
    setIsFormOpen(false);
  }

  function handleDelete(id) {
    onDelete(id);
    setSelectedId((current) => (current === id ? null : current));
  }

  function handleReset() {
    onReset();
    setSelectedId(null);
  }

  const visibleStudents = filterStudents(students, {
    searchQuery,
    fieldOfStudy,
    sort,
    order
  });

  const activeCount = students.filter((student) => student.active).length;
  const selectedStudent = students.find((s) => s.id === selectedId) ?? null;
  const existingEmails = students.map((s) => s.email.toLowerCase());
  const availableFields = [...new Set(students.map((s) => s.fieldOfStudy))];

  return (
    <>
      <StudentSummary
        total={students.length}
        active={activeCount}
        filtered={visibleStudents.length}
      />

      <div className="toolbar">
        <button
          type="button"
          className="btn-primary"
          onClick={() => setIsFormOpen((open) => !open)}
        >
          {isFormOpen ? "Ukryj formularz" : "+ Dodaj studenta"}
        </button>
        <button type="button" onClick={handleReset}>
          Przywróć dane przykładowe
        </button>
      </div>

      {isFormOpen && (
        <StudentForm onAdd={handleAdd} existingEmails={existingEmails} />
      )}

      <StudentFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        fieldOfStudy={fieldOfStudy}
        onFieldChange={setFieldOfStudy}
        sort={sort}
        onSortChange={setSort}
        order={order}
        onOrderChange={setOrder}
        availableFields={availableFields}
      />

      <div className="content-grid">
        <StudentList
          students={visibleStudents}
          totalCount={students.length}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onDelete={handleDelete}
          onToggleActive={onToggleActive}
        />

        <StudentDetails
          student={selectedStudent}
          onClose={() => setSelectedId(null)}
        />
      </div>
    </>
  );
}