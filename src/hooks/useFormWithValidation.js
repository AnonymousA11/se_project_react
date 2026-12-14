import { useState } from "react";

function validateValues(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required.";
  } else if (values.name.length > 30) {
    errors.name = "Name must be 30 characters or fewer.";
  }

  if (!values.imageUrl.trim()) {
    errors.imageUrl = "Image URL is required.";
  } else {
    try {
      const imageUrl = new URL(values.imageUrl);
      if (imageUrl.protocol !== "http:" && imageUrl.protocol !== "https:") {
        errors.imageUrl = "Enter a valid image URL.";
      }
    } catch {
      errors.imageUrl = "Enter a valid image URL.";
    }
  }

  if (!values.weather) {
    errors.weather = "Select a weather type.";
  }

  return errors;
}

export function useFormWithValidation(defaultValues) {
  const [values, setValues] = useState({ ...defaultValues });
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  function handleChange(evt) {
    const { name, value } = evt.target;
    const nextValues = { ...values, [name]: value };
    const nextErrors = validateValues(nextValues);

    setValues(nextValues);
    setIsValid(Object.keys(nextErrors).length === 0);
    if (hasSubmitted) {
      setErrors(nextErrors);
    }
  }

  function validateForm() {
    const nextErrors = validateValues(values);

    setHasSubmitted(true);
    setErrors(nextErrors);
    setIsValid(Object.keys(nextErrors).length === 0);
    return Object.keys(nextErrors).length === 0;
  }

  function resetForm() {
    setValues({ ...defaultValues });
    setErrors({});
    setIsValid(false);
    setHasSubmitted(false);
  }

  return {
    values,
    errors,
    isValid,
    handleChange,
    validateForm,
    resetForm,
    setValues,
  };
}
