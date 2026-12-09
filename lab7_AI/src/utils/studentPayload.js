export function normalizeStudentPayload(form) {
  return {
    fullName: form.fullName.trim(),
    email: form.email.trim(),
    city: form.city.trim(),
    fieldOfStudy: form.fieldOfStudy.trim(),
    year: Number(form.year),
    active: Boolean(form.active)
  };
}

export function mapProblemDetailsErrors(error) {
  const fieldErrors = {};
  const list = error?.details?.errors;

  if (Array.isArray(list)) {
    for (const item of list) {
      if (item.field) {
        fieldErrors[item.field] = item.message;
      }
    }
  }

  return fieldErrors;
}