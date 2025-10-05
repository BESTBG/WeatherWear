import { memo } from "react";

const MissionCard = memo(function MissionCard({ icon, title, description }) {
  return (
    <div
      className="flex items-start gap-4 p-6 bg-white rounded-lg border border-slate-200 shadow-sm dark:bg-slate-900/60 dark:border-white/10 dark:shadow-[0_10px_28px_-6px_rgba(0,0,0,0.5)] dark:text-slate-100"
      role="article"
      aria-labelledby={`mission-${icon}`}
    >
      <div className="flex-shrink-0 text-primary mt-1 dark:text-[#13a4ec]">
        <span
          className="material-symbols-outlined text-3xl dark:text-[#13a4ec]"
          aria-hidden="true"
        >
          {icon}
        </span>
      </div>
      <div>
        <h3
          id={`mission-${icon}`}
          className="font-bold text-slate-900 mb-1 dark:text-white"
        >
          {title}
        </h3>
        <p className="dark:text-slate-300">{description}</p>
      </div>
    </div>
  );
});

export default MissionCard;
