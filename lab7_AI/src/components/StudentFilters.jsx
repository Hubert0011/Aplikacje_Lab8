export default function StudentFilters({
  searchQuery,
  onSearchChange,
  fieldOfStudy,
  onFieldChange,
  sort,
  onSortChange,
  order,
  onOrderChange,
  availableFields = []
}) {
  return (
    <section className="filters-panel" aria-label="Filtrowanie i sortowanie">
      <div className="form-group">
        <label htmlFor="searchQuery">Szukaj studenta</label>
        <input
          id="searchQuery"
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Imię lub nazwisko..."
        />
      </div>

      <div className="form-group">
        <label htmlFor="fieldFilter">Kierunek studiów</label>
        <select
          id="fieldFilter"
          value={fieldOfStudy}
          onChange={(e) => onFieldChange(e.target.value)}
        >
          <option value="">Wszystkie kierunki</option>
          {availableFields.map((field) => (
            <option key={field} value={field}>
              {field}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="sortField">Sortuj według</label>
        <select
          id="sortField"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="fullName">Imię i nazwisko</option>
          <option value="year">Rok studiów</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="sortOrder">Kolejność</label>
        <select
          id="sortOrder"
          value={order}
          onChange={(e) => onOrderChange(e.target.value)}
        >
          <option value="asc">Rosnąco</option>
          <option value="desc">Malejąco</option>
        </select>
      </div>
    </section>
  );
}