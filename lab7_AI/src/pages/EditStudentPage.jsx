import { Link, useParams } from "react-router";

export default function EditStudentPage() {
  const { id } = useParams();

  return (
    <section>
      <h2>Edycja studenta (ID: {id})</h2>
      <p> Formularz edycji </p>
      <Link to={`/students/${id}`}>Powrót do szczegółów</Link>
    </section>
  );
}