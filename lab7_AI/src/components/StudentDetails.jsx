export default function StudentDetails({ student, onClose }) {
  if (!student) {
    return (
      <aside className="details-panel empty">
        <p>Wybierz studenta z listy, aby wyświetlić szczegółowe informacje.</p>
      </aside>
    );
  }

  return (
    <aside className="details-panel" aria-label="Szczegóły studenta">
      <h2>Szczegóły studenta</h2>
      <dl className="details-list">
        <dt>ID</dt>
        <dd>{student.id}</dd>

        <dt>Imię i nazwisko</dt>
        <dd>{student.fullName}</dd>

        <dt>E-mail</dt>
        <dd>{student.email}</dd>

        <dt>Miasto</dt>
        <dd>{student.city}</dd>

        <dt>Kierunek</dt>
        <dd>{student.fieldOfStudy}</dd>

        <dt>Rok studiów</dt>
        <dd>{student.year}</dd>

        <dt>Status</dt>
        <dd>{student.active ? "Aktywny" : "Nieaktywny"}</dd>

        <dt>Data utworzenia</dt>
        <dd>{new Date(student.createdAt).toLocaleString("pl-PL")}</dd>
      </dl>

      <button type="button" onClick={onClose}>
        Zamknij szczegóły
      </button>
    </aside>
  );
}