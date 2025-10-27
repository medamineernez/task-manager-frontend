"use client";

import { useState, FormEvent } from "react";

export type Field = {
  name: string;
  label: string;
  type: "text" | "textarea" | "select" | "date";
  options?: { label: string; value: string }[]; 
  required?: boolean;
};

type Props<T extends Record<string, unknown>> = {
  fields: Field[];
  onSubmit: (values: T) => Promise<void> | void;
  submitLabel?: string;
};

export default function DynamicForm<T extends Record<string, unknown>>({ 
  fields, 
  onSubmit, 
  submitLabel = "Submit" 
}: Props<T>) {
  const [values, setValues] = useState<Record<string, unknown>>(
    fields.reduce((acc, f) => ({ ...acc, [f.name]: "" }), {})
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(values as T);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {fields.map((field) => (
        <div key={field.name}>
          <label className="block mb-1 font-medium">{field.label}</label>
          {field.type === "textarea" ? (
            <textarea
              name={field.name}
              value={values[field.name] as string}
              onChange={handleChange}
              required={field.required}
              className="w-full border rounded-md p-2"
            />
          ) : field.type === "select" ? (
            <select
              name={field.name}
              value={values[field.name] as string}
              onChange={handleChange}
              required={field.required}
              className="w-full border rounded-md p-2"
            >
              <option value="">Select {field.label}</option>
              {field.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={field.type}
              name={field.name}
              value={values[field.name] as string}
              onChange={handleChange}
              required={field.required}
              className="w-full border rounded-md p-2"
            />
          )}
        </div>
      ))}
      <button type="submit" className="btn">
        {submitLabel}
      </button>
    </form>
  );
}
