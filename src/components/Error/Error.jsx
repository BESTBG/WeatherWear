import { memo } from "react";
import { Link } from "react-router-dom";

const ErrorState = memo(function ErrorState({
  onRetry = () => {},
  supportHref = "/contact",
  className = "",
}) {
  return (
    <section
      className={`flex min-h-[60vh] items-center justify-center bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-200 ${className}`}
      role="alert"
      aria-live="assertive"
    >
      <div className="mx-auto max-w-lg p-8 text-center">
        {/* Icon */}
        <div className="mb-6 flex justify-center">
          <div className="flex h-32 w-32 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
            <span className="material-symbols-outlined text-6xl text-red-500 dark:text-red-400">
              error
            </span>
          </div>
        </div>

        {/* Title */}
        <h2 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white">
          Failed to load data
        </h2>

        {/* Description */}
        <p className="mb-6 text-gray-600 dark:text-gray-400">
          We couldn&apos;t retrieve the outfit recommendations due to a network
          issue. Please check the connection and try again.
        </p>

        {/* Actions */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={onRetry}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-primary/90 sm:w-auto cursor-pointer"
          >
            <span className="material-symbols-outlined">refresh</span>
            Retry
          </button>

          <Link
            to={supportHref}
            className="w-full rounded-lg bg-gray-200 px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 sm:w-auto"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </section>
  );
});

export default ErrorState;
