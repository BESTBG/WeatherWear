import { memo } from "react";
import { Link } from "react-router-dom";

const NotFoundPage = memo(function NotFoundPage({ className = "" }) {
  return (
    <main
      className={`flex-1 flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 ${className}`}
      role="main"
      aria-labelledby="notfound-heading"
    >
      <div className="w-full max-w-md">
        {/* Icon + glow */}
        <div className="relative w-full max-w-xs mx-auto mb-8">
          <div className="absolute inset-0 rounded-full blur-2xl opacity-40 bg-gradient-to-tr from-sky-300 to-indigo-400" />
          <span
            className="material-symbols-outlined text-9xl text-primary relative z-10 fv-icon"
            style={{fontSize: "128px"}}
            aria-hidden="true"
          >
            cloud_off
          </span>
        </div>

        {/* Heading */}
        <h2
          id="notfound-heading"
          className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900"
        >
          404&nbsp;–&nbsp;Page&nbsp;Not&nbsp;Found
        </h2>

        {/* Sub-text */}
        <p className="mt-4 text-base text-gray-600">
          Oops! It seems you&apos;ve wandered off the path. The page you&apos;re
          looking for isn&apos;t here.
        </p>

        {/* CTA */}
        <div className="mt-10">
          <Link
            to={"/"}
            className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:ring-offset-2"
            aria-label="Go back to homepage"
          >
            <span className="material-symbols-outlined mr-2">home</span>
            Go&nbsp;Back&nbsp;Home
          </Link>
        </div>
      </div>
    </main>
  );
});

export default NotFoundPage;
