export default function StudentFilters({
  filters,
  onFilterChange,
  onReset
}) {
  function handleChange(event) {
    const { name, value } = event.target;
    onFilterChange(name, value);
  }

  return (
    <section
      aria-label="Filtrowanie i sortowanie"
      style={{
        marginBottom: "20px",
        padding: "12px",
        border: "1px solid #333",
        borderRadius: "6px"
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
        <label>
          Szukaj:{" "}
          <input
            type="text"
            name="q"
            placeholder="Imię, nazwisko lub e-mail..."
            value={filters.q}
            onChange={handleChange}
          />
        </label>

        <label>
          Miasto:{" "}
          <input
            type="text"
            name="city"
            placeholder="np. Lublin"
            value={filters.city}
            onChange={handleChange}
          />
        </label>

        <label>
          Status:{" "}
          <select name="active" value={filters.active} onChange={handleChange}>
            <option value="">Wszyscy</option>
            <option value="true">Tylko aktywni</option>
            <option value="false">Tylko nieaktywni</option>
          </select>
        </label>

        <label>
          Sortuj według:{" "}
          <select name="sort" value={filters.sort} onChange={handleChange}>
            <option value="id">ID</option>
            <option value="fullName">Imię i nazwisko</option>
            <option value="city">Miasto</option>
            <option value="year">Rok studiów</option>
          </select>
        </label>

        <label>
          Kierunek:{" "}
          <select name="order" value={filters.order} onChange={handleChange}>
            <option value="asc">Rosnąco (ASC)</option>
            <option value="desc">Malejąco (DESC)</option>
          </select>
        </label>

        <button type="button" onClick={onReset}>
          Wyczyść filtry
        </button>
      </div>
    </section>
  );
}