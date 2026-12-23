import { useState } from "react";

export default function useFormFields(initialValues) {
  const [values, setValues] = useState(initialValues);
  const onChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };
  return { values, onChange, clear: () => setValues(initialValues) };
}
