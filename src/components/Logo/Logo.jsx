import { memo } from "react";
import { Link } from "react-router-dom";

const Logo = memo(function Logo({
  size = "default",
  clickable = true,
  className = "",
  showText = true,
}) {
  const sizeClasses = {
    small: "h-6 w-6",
    default: "h-8 w-8",
    large: "h-12 w-12",
  };

  const textSizeClasses = {
    small: "text-lg",
    default: "text-xl",
    large: "text-2xl",
  };

  const LogoContent = () => (
    <div
      className={`flex items-center gap-3 text-slate-800 dark:text-slate-100 ${className}`}
    >
      <svg
        className={`${sizeClasses[size]} text-primary dark:text-[#13a4ec]`}
        fill="none"
        viewBox="0 0 48 48"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-labelledby="logo-title"
      >
        <title id="logo-title">WeatherWear Logo</title>
        <path
          d="M4 42.4379C4 42.4379 14.0962 36.0744 24 41.1692C35.0664 46.8624 44 42.2078 44 42.2078L44 7.01134C44 7.01134 35.068 11.6577 24.0031 5.96913C14.0971 0.876274 4 7.27094 4 7.27094L4 42.4379Z"
          fill="currentColor"
        />
      </svg>
      {showText && (
        <span
          className={`${textSizeClasses[size]} font-bold leading-tight tracking-[-0.015em] dark:text-white`}
        >
          WeatherWear
        </span>
      )}
    </div>
  );

  if (!clickable) {
    return <LogoContent />;
  }

  return (
    <Link
      to="/"
      className="inline-block focus:outline-none rounded"
      aria-label="Go to WeatherWear homepage"
    >
      <LogoContent />
    </Link>
  );
});

export default Logo;
