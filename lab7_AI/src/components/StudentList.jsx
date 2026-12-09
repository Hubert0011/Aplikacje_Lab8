import StudentCard from "./StudentCard";

export default function StudentList({
  students,
  totalCount,
  selectedId,
  onSelect,
  onDelete,
  onToggleActive
}) {
  if (totalCount === 0) {
    return <p className="empty-state">Brak studentów.</p>;
  }

  if (students.length === 0) {
    return <p className="empty-state">Brak wyników wyszukiwania.</p>;
  }

  return (
    <section className="student-list" aria-label="Lista studentów">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          selected={student.id === selectedId}
          onSelect={onSelect}
          onDelete={onDelete}
          onToggleActive={onToggleActive}
        />
      ))}
    </section>
  );
}