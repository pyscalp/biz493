// src/components/FormField.jsx
import React from 'react';

/**
 * @param {object} props
 * @param {string} props.label - The label for the form field.
 * @param {string} props.name - The name attribute for the input.
 * @param {string} [props.type='text'] - The type attribute for the input (e.g., 'text', 'email', 'password').
 * @param {object} props.register - The register function from react-hook-form.
 * @param {object} props.errors - The errors object from react-hook-form.
 * @param {string} [props.placeholder=''] - The placeholder text for the input.
 * @param {object} [props.validationRules={}] - Validation rules for react-hook-form.
 * @param {boolean} [props.isTextArea=false] - If true, renders a textarea instead of an input.
 */
function FormField({ label, name, type = 'text', register, errors, placeholder = '', validationRules = {}, isTextArea = false }) {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-gray-700 text-sm font-bold mb-2">
        {label}
      </label>
      {isTextArea ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-transparent ${
            errors[name] ? 'border-red-500' : ''
          }`}
          rows="5"
          {...register(name, validationRules)}
        ></textarea>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-transparent ${
            errors[name] ? 'border-red-500' : ''
          }`}
          {...register(name, validationRules)}
        />
      )}
      {errors[name] && (
        <p className="text-red-500 text-xs italic mt-1">{errors[name].message}</p>
      )}
    </div>
  );
}

export default FormField;