'use client';

import { useState } from 'react';
import type { FormSchema, Field } from '../../../../../packages/schemas/form';

type Props = {
  schema: FormSchema;
};

export default function DynamicForm({ schema }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch(schema.submit.endpoint, {
        method: schema.submit.method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Submission failed');

      setSuccess(true);
    } catch (err) {
      setError(schema.confirmation.errorMessage);
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="form-success">
        {schema.confirmation.successMessage}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {schema.fields.map((field) => (
        <FormField key={field.id} field={field} />
      ))}

      {error && <p className="text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="rounded bg-black px-4 py-2 text-white"
      >
        {loading ? 'Submitting…' : 'Submit'}
      </button>
    </form>
  );
}

/* ----------------------------------
 * Field Renderer
 * ---------------------------------- */

function FormField({ field }: { field: Field }) {
  switch (field.type) {
    case 'text':
    case 'email':
    case 'tel':
      return (
        <div>
          <label className="block font-medium">{field.label}</label>
          <input
            type={field.type}
            name={field.name}
            required={field.required}
            placeholder={field.placeholder}
            className="w-full rounded border px-3 py-2"
          />
        </div>
      );

    case 'select':
      return (
        <div>
          <label className="block font-medium">{field.label}</label>
          <select
            name={field.name}
            required={field.required}
            className="w-full rounded border px-3 py-2"
          >
            <option value="">Select</option>
            {field.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      );

    case 'checkbox':
      return (
        <label className="flex items-center gap-2">
          <input type="checkbox" name={field.name} />
          {field.label}
        </label>
      );

    default:
      return null;
  }
}
