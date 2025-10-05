import { memo } from "react";

const Loading = memo(function Loading({
  className = "",
  title = "",
  description = "",
}) {
  return (
    <div
      className={`flex min-h-screen flex-col items-center justify-center bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-200 ${className}`}
      role="status"
      aria-live="polite"
    >
      <div className="text-center p-8">
        {/* Spinner */}
        <div className="relative mx-auto mb-8 h-24 w-24">
          <div className="absolute inset-0 rounded-full border-4 border-primary/20 dark:border-primary/30" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin" />
          <span className="material-symbols-outlined absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-5xl text-primary">
            cloud
          </span>
        </div>

        {/* Text */}
        <h1 className="mb-2 text-2xl font-bold">{title}</h1>
        <p className="text-gray-600 dark:text-gray-400">{description}</p>
      </div>
    </div>
  );
});

export default Loading;
