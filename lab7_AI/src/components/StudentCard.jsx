import { Link } from "react-router";

export default function StudentCard({
  student,
  selected,
  onSelect,
  onDelete,
  onToggleActive
}) {
  return (
    <article className={selected ? "student-card selected" : "student-card"}>
      <div className="card-header">
        <h3>
          <Link to={`/students/${student.id}`}>{student.fullName}</Link>
        </h3>
        <span className={student.active ? "badge active" : "badge inactive"}>
          {student.active ? "Aktywny" : "Nieaktywny"}
        </span>
      </div>

      <p className="card-meta">{student.email}</p>
      <p className="card-meta">
        {student.city} • {student.fieldOfStudy}, rok {student.year}
      </p>

      <div className="card-actions">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={student.active}
            onChange={() => onToggleActive(student.id)}
          />
          Aktywny
        </label>

        <button type="button" onClick={() => onSelect(student.id)}>
          Podgląd
        </button>

        <button
          type="button"
          className="btn-danger"
          aria-label={`Usuń ${student.fullName}`}
          onClick={() => onDelete(student.id)}
        >
          Usuń
        </button>
      </div>
    </article>
  );
}