export default function StudentSummary({ total, active, filtered }) {
  return (
    <section className="summary-bar" aria-label="Podsumowanie">
      <div className="summary-item">
        <span>Wszyscy studenci</span>
        <strong>{total}</strong>
      </div>
      <div className="summary-item">
        <span>Aktywni</span>
        <strong>{active}</strong>
      </div>
      <div className="summary-item">
        <span>Wyświetlani</span>
        <strong>{filtered}</strong>
      </div>
    </section>
  );
}