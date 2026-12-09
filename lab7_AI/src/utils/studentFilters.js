export function filterStudents(
  students,
  { searchQuery = "", fieldOfStudy = "", sort = "fullName", order = "asc" } = {}
) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const normalizedField = fieldOfStudy.trim().toLowerCase();

  const filtered = students.filter((student) => {
    const matchesQuery =
      !normalizedQuery ||
      student.fullName.toLowerCase().includes(normalizedQuery);

    const matchesField =
      !normalizedField ||
      student.fieldOfStudy.toLowerCase() === normalizedField;

    return matchesQuery && matchesField;
  });

  const direction = order === "desc" ? -1 : 1;

  return [...filtered].sort((a, b) => {
    if (sort === "year") {
      return (a.year - b.year) * direction;
    }
    return a.fullName.localeCompare(b.fullName, "pl") * direction;
  });
}