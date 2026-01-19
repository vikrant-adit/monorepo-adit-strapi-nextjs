/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import DynamicForm from "@/components/forms/DynamicForm";
import { useFormMap } from "@/context/FormMapContext";

export type NewFormBlockProps = {
  formKey: string;
  display_mode?: "inline" | "popup";
  popup_button_text?: string;
};

export default function NewFormBlock(props: NewFormBlockProps) {
  const { formKey, display_mode = "inline", popup_button_text = "Open Form" } =
    props;

  const safeKey = (formKey || "").trim();

  const formMap = useFormMap();
  const hasFormMap = formMap && Object.keys(formMap).length > 0;

  const formSchema = formMap?.[safeKey];

  // ✅ Editor safe message (no confusion)
  if (!hasFormMap) {
    return (
      <div className="rounded border border-yellow-300 bg-yellow-50 p-3 text-sm text-yellow-800">
        ⚠️ Form preview not available in editor.
        <br />
        Form Key: <b>{safeKey || "N/A"}</b>
        <br />
        It will render correctly on the live page.
      </div>
    );
  }

  // ❌ Form key mismatch case
  if (!formSchema) {
    return (
      <div className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
        ❌ Form not found: <b>{safeKey}</b>
        <br />
        Available keys:{" "}
        <span className="font-medium">
          {Object.keys(formMap || {}).join(", ")}
        </span>
      </div>
    );
  }

  const schema = {
    ...formSchema,
    id: safeKey,
    submit: {
      endpoint: "form-lead",
      method: "POST",
    },
  };

  // ✅ INLINE
  if (display_mode === "inline") {
    return <DynamicForm schema={schema} />;
  }

  // ✅ POPUP
  return <FormPopup schema={schema} buttonText={popup_button_text} />;
}

function FormPopup({
  schema,
  buttonText,
}: {
  schema: any;
  buttonText: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        className="rounded bg-black px-4 py-2 text-white"
        onClick={() => setOpen(true)}
      >
        {buttonText}
      </button>

      {open && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-3 sm:p-6">
          <div
            className="
              relative w-full max-w-3xl
              rounded-2xl bg-white shadow-xl
              overflow-hidden flex flex-col
            "
            style={{ maxHeight: "90vh" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b px-4 py-3 sm:px-6">
              <h3 className="text-base sm:text-lg font-semibold">
                Get in touch
              </h3>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-1 text-sm hover:bg-gray-100"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-6 overflow-hidden">
              <DynamicForm schema={schema} variant="popup" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
