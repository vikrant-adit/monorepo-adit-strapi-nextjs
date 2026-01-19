'use client';

import { useState } from 'react';
import type { FormSchema, Field } from '../../../../../packages/schemas/form';

import { getStoredUTMs } from '@/lib/utm-client';
import { getDefaultUTMs } from '@/lib/LeadControll/utm-default-data';

import { getLeadSourceConfigCached } from '@/lib/LeadControll/leadSourceConfig';
import { trackLeadSourceTS } from '@/lib/LeadControll/leadSourceResolver';

type Props = {
  schema: FormSchema;
  display_mode?: 'inline' | 'popup';

  // optional: popup button settings
  popup_button_text?: string;
  variant?: 'inline' | 'popup';
};

export default function DynamicForm({ schema, variant = 'inline' }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const values = Object.fromEntries(formData.entries());

    // ✅ 1) Get UTMs (defaults + stored)
    const stored = getStoredUTMs();
    const utms = {
      ...getDefaultUTMs(),
      ...(stored || {}),
    };

    // ✅ 2) Fetch mapping config from Strapi (cached)
    const leadSourceConfig = await getLeadSourceConfigCached();

    // ✅ 3) Match Adit's trackLeadSource logic
    // forcedSource = same as $("#check_for_fb_rsrc").val()
    // if you don't have it, keep it empty string
    const forcedSource =
      (values.check_for_fb_rsrc as string) ||
      (values.forced_source as string) ||
      '';

    const { leadsrc } = trackLeadSourceTS(
      {
        trfcsrc: utms?.utm_source || 'direct',
        forcedSource,
        utm_medium: utms?.utm_medium || '',
        utm_campaign: utms?.utm_campaign || '',
      },
      leadSourceConfig
    );

    // ✅ 4) Build final payload
    const payload = {
      ...values,

      // 👇 must match Strapi schema keys
      practice_name: values.practice_name || null,
      full_name: values.full_name || null,
      email: values.email || null,
      phone: values.phone || null,
      role: values.role || null,
      pms: values.pms || null,
      other_pms: values.other_pms || null,
      dental_practice: values.dental_practice || null,
      best_time: values.best_time || null,
      note: values.note || null,
      gift_card: values.gift_card || null,
      referrer: document.referrer || null,
      traffic_source: utms?.utm_source || 'direct',
      uuid: values.uuid || null,

      // 👇 utm fields in schema
      utm_campaign: utms?.utm_campaign || null,
      utm_medium: utms?.utm_medium || null,
      utm_term: utms?.utm_term || null,
      utm_content: utms?.utm_content || null,
      gclid: utms?.gclid || null,

      // 👇 CRM lead source (Adit matched)
      utm_lead_source: leadsrc,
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
          body: JSON.stringify({ data: payload }),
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
    <form
      onSubmit={handleSubmit}
      className={`${variant === 'popup' ? 'space-y-3' : 'space-y-4'}`}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {schema.fields.map((field) => (
          <FormField key={field.id} field={field} />
        ))}
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded bg-black px-4 py-2 text-white disabled:opacity-50"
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
          <label className="mb-1 block font-medium">{field.label}</label>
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
          <label className="mb-1 block font-medium">{field.label}</label>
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
