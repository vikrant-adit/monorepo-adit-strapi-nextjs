'use client';

import { useState } from 'react';
import type { FormSchema, Field } from '../../../../../packages/schemas/form';
import { getStoredUTMs } from '@/lib/utm-client';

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
  const values = Object.fromEntries(formData.entries());
const pathname = window.location.pathname
  .replace(/^\/|\/$/g, '') || 'home';

const payload = {
  ...values,
  form_slug: schema.id,
  page_slug: pathname,
  page_url: window.location.href,
  form_data: values,
};

console.log('Submitting payload:', payload);

  try {
   const res = await fetch(
  process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL + schema.submit.endpoint,
  {
    method: schema.submit.method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_LOCAL_AUTH_TOKEN}`,
    },
    body: JSON.stringify(payload),
  }
);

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
      <div className="rounded border border-green-300 bg-green-50 p-4 text-green-700">
        {schema.confirmation.successMessage}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {schema.fields.map((field) => (
        <FormField key={field.id} field={field} />
      ))}

      {error && (
        <p className="text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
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
          <label className="mb-1 block font-medium">
            {field.label}
          </label>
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
          <label className="mb-1 block font-medium">
            {field.label}
          </label>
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
