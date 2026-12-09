import { useState } from "react";
import { validateStudent } from "../utils/validation";

const emptyForm = {
  fullName: "",
  email: "",
  city: "",
  fieldOfStudy: "",
  year: "1"
};

export default function StudentForm({ onAdd, existingEmails = [] }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateStudent(form, existingEmails);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onAdd({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      city: form.city.trim(),
      fieldOfStudy: form.fieldOfStudy.trim(),
      year: Number(form.year)
    });

    setForm(emptyForm);
    setErrors({});
  }

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <h2>Nowy student</h2>

      <div className="form-group">
        <label htmlFor="fullName">Imię i nazwisko</label>
        <input
          id="fullName"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
        />
        {errors.fullName && <p className="error-msg" role="alert">{errors.fullName}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error-msg" role="alert">{errors.email}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="city">Miasto</label>
        <input
          id="city"
          name="city"
          value={form.city}
          onChange={handleChange}
        />
        {errors.city && <p className="error-msg" role="alert">{errors.city}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="fieldOfStudy">Kierunek</label>
        <input
          id="fieldOfStudy"
          name="fieldOfStudy"
          value={form.fieldOfStudy}
          onChange={handleChange}
        />
        {errors.fieldOfStudy && <p className="error-msg" role="alert">{errors.fieldOfStudy}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="year">Rok studiów</label>
        <input
          id="year"
          name="year"
          type="number"
          min="1"
          max="5"
          value={form.year}
          onChange={handleChange}
        />
        {errors.year && <p className="error-msg" role="alert">{errors.year}</p>}
      </div>

      <button type="submit" className="btn-primary" disabled={!form.fullName.trim()}>
        Dodaj studenta
      </button>
    </form>
  );
}