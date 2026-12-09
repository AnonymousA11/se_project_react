import { useState } from "react";

export function useForm(defaultValues) {
  const [values, setValues] = useState(defaultValues);
  console.log(values);

  function handleChange(evt) {
    const { name, value } = evt.target;
    setValues({ ...values, [name]: value });
    console.log(values);
  }

  const resetForm = () => {
    setValues(defaultValues);
  };

  return { values, resetForm, setValues, handleChange };
}
