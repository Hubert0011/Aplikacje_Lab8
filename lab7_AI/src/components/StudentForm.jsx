import { useEffect, useState } from "react";
import {
  normalizeStudentPayload,
  mapProblemDetailsErrors
} from "../utils/studentPayload";

const EMPTY_FORM = {
  fullName: "",
  email: "",
  city: "",
  fieldOfStudy: "",
  year: 1,
  active: true
};

export default function StudentForm({
  initialValues = null,
  onSubmit,
  submitLabel = "Dodaj studenta"
}) {
  const [form, setForm] = useState(initialValues ?? EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setForm(initialValues ?? EMPTY_FORM);
    setFieldErrors({});
    setSubmitError("");
  }, [initialValues]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  function validateClient(payload) {
    const errors = {};
    if (payload.fullName.length < 3) {
      errors.fullName = "Imię i nazwisko musi mieć co najmniej 3 znaki.";
    }
    if (!payload.email.includes("@")) {
      errors.email = "Podaj poprawny adres e-mail.";
    }
    if (!payload.city) {
      errors.city = "Miasto jest wymagane.";
    }
    if (!payload.fieldOfStudy) {
      errors.fieldOfStudy = "Kierunek studiów jest wymagany.";
    }
    if (!Number.isInteger(payload.year) || payload.year < 1 || payload.year > 5) {
      errors.year = "Rok studiów musi być liczbą całkowitą z zakresu 1–5.";
    }
    return errors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError("");

    const payload = normalizeStudentPayload(form);
    const clientErrors = validateClient(payload);

    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      await onSubmit(payload);
      if (!initialValues) {
        setForm(EMPTY_FORM);
      }
    } catch (err) {
      if (err.status === 400) {
        const serverFieldErrors = mapProblemDetailsErrors(err);
        if (Object.keys(serverFieldErrors).length > 0) {
          setFieldErrors(serverFieldErrors);
        } else {
          setSubmitError(err.message);
        }
      } else if (err.status === 409) {
        setFieldErrors({ email: err.message || "Student o takim adresie e-mail już istnieje." });
      } else {
        setSubmitError(err.message || "Nie udało się zapisać studenta.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "24px" }} noValidate>
      <h2>{initialValues ? "Edytuj dane studenta" : "Dodaj nowego studenta"}</h2>

      {submitError && (
        <p role="alert" style={{ color: "#ff6b6b" }}>
          {submitError}
        </p>
      )}

      <div style={{ marginBottom: "10px" }}>
        <label>
          Imię i nazwisko:{" "}
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            disabled={submitting}
          />
        </label>
        {fieldErrors.fullName && (
          <div style={{ color: "#ff6b6b", fontSize: "0.9em" }}>{fieldErrors.fullName}</div>
        )}
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>
          E-mail:{" "}
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            disabled={submitting}
          />
        </label>
        {fieldErrors.email && (
          <div style={{ color: "#ff6b6b", fontSize: "0.9em" }}>{fieldErrors.email}</div>
        )}
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>
          Miasto:{" "}
          <input
            type="text"
            name="city"
            value={form.city}
            onChange={handleChange}
            disabled={submitting}
          />
        </label>
        {fieldErrors.city && (
          <div style={{ color: "#ff6b6b", fontSize: "0.9em" }}>{fieldErrors.city}</div>
        )}
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>
          Kierunek studiów:{" "}
          <input
            type="text"
            name="fieldOfStudy"
            value={form.fieldOfStudy}
            onChange={handleChange}
            disabled={submitting}
          />
        </label>
        {fieldErrors.fieldOfStudy && (
          <div style={{ color: "#ff6b6b", fontSize: "0.9em" }}>{fieldErrors.fieldOfStudy}</div>
        )}
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>
          Rok studiów (1–5):{" "}
          <input
            type="number"
            name="year"
            min="1"
            max="5"
            value={form.year}
            onChange={handleChange}
            disabled={submitting}
          />
        </label>
        {fieldErrors.year && (
          <div style={{ color: "#ff6b6b", fontSize: "0.9em" }}>{fieldErrors.year}</div>
        )}
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label>
          <input
            type="checkbox"
            name="active"
            checked={Boolean(form.active)}
            onChange={handleChange}
            disabled={submitting}
          />{" "}
          Aktywny
        </label>
      </div>

      <button type="submit" disabled={submitting}>
        {submitting ? "Zapisywanie..." : submitLabel}
      </button>
    </form>
  );
}