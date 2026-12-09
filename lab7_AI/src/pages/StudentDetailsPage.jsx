import { Link, useParams } from "react-router";

export default function StudentDetailsPage({ students }) {
  const { id } = useParams();
  const student = students.find((s) => s.id === Number(id));

  if (!student) {
    return (
      <section className="details-panel">
        <h2>Nie znaleziono studenta</h2>
        <p>Student o identyfikatorze {id} nie istnieje w bazie.</p>
        <Link to="/students">← Powrót do listy studentów</Link>
      </section>
    );
  }

  return (
    <section className="details-panel">
      <h2>{student.fullName}</h2>
      <dl className="details-list">
        <dt>ID</dt>
        <dd>{student.id}</dd>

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

      <Link to="/students">← Powrót do listy studentów</Link>
    </section>
  );
}