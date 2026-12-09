import { Link } from "react-router";

export default function StudentList({
  students,
  pendingIds = [],
  onSelect,
  onToggleActive,
  onDelete
}) {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {students.map((student) => {
        const isPending = pendingIds.includes(student.id);

        return (
          <li
            key={student.id}
            style={{
              marginBottom: "16px",
              paddingBottom: "12px",
              borderBottom: "1px solid #333",
              opacity: isPending ? 0.6 : 1
            }}
          >
            <h3>
              <Link to={`/students/${student.id}`}>{student.fullName}</Link>
            </h3>
            <p>{student.active ? "Aktywny" : "Nieaktywny"}</p>
            <p>{student.email}</p>
            <p>
              {student.city} • {student.fieldOfStudy}, rok {student.year}
            </p>

            <div style={{ display: "flex", gap: "8px", justifyContent: "center", alignItems: "center" }}>
              <label>
                <input
                  type="checkbox"
                  checked={Boolean(student.active)}
                  disabled={isPending}
                  onChange={() => onToggleActive?.(student)}
                />{" "}
                Aktywny
              </label>

              <button
                type="button"
                disabled={isPending}
                onClick={() => onSelect?.(student.id)}
              >
                Podgląd
              </button>

              <button
                type="button"
                disabled={isPending}
                onClick={() => onDelete?.(student)}
              >
                {isPending ? "Usuwanie..." : "Usuń"}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}