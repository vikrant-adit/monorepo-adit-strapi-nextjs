/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import FormRenderer from "@/components/FormRenderer";

export type FormBlockProps = {
  formKey: string;
  forms: Record<string, any>;
  isGlobal?: boolean;
  globalKey?: string;
};

export default function FormBlock({
  formKey,
  forms,
  isGlobal,
}: FormBlockProps) {
  
  const form = forms?.[formKey];
  console.log("FormBlock render", { formKey, forms });

  if (!form) {
    return (
      <div className="text-sm text-red-500">Form not found: {formKey}</div>
    );
  }

  return <FormRenderer html={form.html} submitConfig={form.submitConfig} isGlobal={isGlobal} />;
}
