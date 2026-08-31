"use client";

import { useActionState } from "react";
import { sendContactEmail, ContactFormState } from "@/app/actions/sendContactEmail";

const initialState: ContactFormState = { success: false, message: "" };

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    sendContactEmail,
    initialState
  );

  return (
    <form action={formAction} className="mx-auto max-w-xl space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-ink">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="mt-1 w-full rounded-lg border border-border bg-white px-4 py-2 text-sm focus:border-teal focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-ink">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-lg border border-border bg-white px-4 py-2 text-sm focus:border-teal focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="mt-1 w-full rounded-lg border border-border bg-white px-4 py-2 text-sm focus:border-teal focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-full bg-teal px-6 py-2 text-sm font-medium text-white transition hover:bg-teal-light disabled:opacity-50"
      >
        {isPending ? "Sending..." : "Send Message"}
      </button>

      {state.message && (
        <p
          className={`text-sm ${state.success ? "text-teal" : "text-red-600"}`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}