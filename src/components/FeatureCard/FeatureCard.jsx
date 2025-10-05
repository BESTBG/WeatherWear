import { memo } from "react";

const FeatureCard = memo(function FeatureCard({ icon, title, description }) {
  return (
    <div
      className="flex flex-col items-center text-center p-6 bg-white rounded-lg border border-slate-200 shadow-sm dark:bg-slate-900/60 dark:border-white/10 dark:text-slate-100 dark:shadow-[0_10px_28px_-6px_rgba(0,0,0,0.5)]"
      role="article"
      aria-labelledby={`feature-${icon}`}
    >
      <div className="flex items-center justify-center rounded-full bg-primary/10 text-primary shrink-0 size-16 mb-4 dark:bg-[#13a4ec1a] dark:text-[#13a4ec] dark:ring-1 dark:ring-white/10">
        <span
          className="material-symbols-outlined text-3xl dark:text-[#13a4ec]"
          aria-hidden="true"
        >
          {icon}
        </span>
      </div>
      <h3
        id={`feature-${icon}`}
        className="text-lg font-bold text-slate-900 mb-2 dark:text-white"
      >
        {title}
      </h3>
      <p className="text-slate-600 text-sm dark:text-slate-300">
        {description}
      </p>
    </div>
  );
});

export default FeatureCard;
