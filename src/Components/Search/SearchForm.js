import { useState } from "react";
import { ComponentFactory } from "../FactoryComponent/ComponentFactory";
import { inputField } from "./inputField";
import styles from "./searchForm.module.scss";

export default function SearchForm({ onSearch }) {
  const initialFormState = {
    name: "",
    gender: "",
    title: "",
    price: "",
    fruit: "",
    vendor: ""
  };

  const [fromFields, setFormFields] = useState(initialFormState);

  let isFormValid = Object.values(fromFields).every(function (val) {
    return val && val.trim() !== "";
  });

  const handleChange = (name, value) => {
    setFormFields((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // ⛔ stop the browser reload
    onSearch(fromFields);
    isFormValid = false;
    setFormFields(initialFormState);
  };

  // ✅ Move this outside SearchForm component
  const fieldComponent = () => {
    return inputField.map((val, idx) => {
      const Component = ComponentFactory[val.type];
      const { options, type, label, name } = val;

      return (
        <div key={name} className={styles.formGroup}>
          <label htmlFor={name} className={styles.label}>
            {label}:
          </label>
          <Component
            options={options}
            onChange={handleChange}
            type={type}
            label={label}
            name={name}
            value={fromFields[name]}
          />
        </div>
      );
    });
  };

  return (
    <div className={styles.SearchForm}>
      <form
        autoComplete="off"
        onSubmit={handleSubmit}
        className={styles.formContainer}
      >
        {/* <FieldComponent formField={fromFields} handleChange={handleChange} /> */}
        {fieldComponent()}
        <button
          type="submit"
          className="btn btn-primary"
          disabled={!isFormValid}
        >
          Submit
        </button>
      </form>
    </div>
  );
}
