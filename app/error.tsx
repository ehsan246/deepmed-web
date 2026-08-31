"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h2 className="font-heading text-2xl font-bold text-ink">
        Something went wrong
      </h2>
      <p className="max-w-md text-sm text-muted">
        We hit an unexpected error. Please try again, or contact us if the
        problem continues.
      </p>
      <button
        onClick={() => reset()}
        className="rounded-full bg-teal px-6 py-2 text-sm font-medium text-white hover:bg-teal-light"
      >
        Try again
      </button>
    </div>
  );
}   