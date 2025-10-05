import { memo } from "react";

const OutfitCard = memo(function OutfitCard({
  title,
  description,
  imageUrl,
  className,
}) {
  return (
    <article
      className="group/card bg-card-background rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl
             dark:bg-slate-900/60 dark:border dark:border-white/10 dark:text-slate-100"
      aria-labelledby={`card-${title.replaceAll(" ", "-")}`}
    >
      <div
        className="h-56 bg-center bg-cover"
        style={{ backgroundImage: `url(${imageUrl})` }}
        role="img"
        aria-label={`${title} image`}
      />

      <div className="p-6">
        <h3
          id={`card-${title.replaceAll(" ", "-")}`}
          className="text-xl font-bold text-textPrimary mb-2 dark:text-white"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          {title}
        </h3>
        <p className="text-textSecondary mb-4 dark:text-slate-300">
          {description}
        </p>

        <div className="inline-flex items-center font-semibold text-primary hover:text-primary-hover transition-colors dark:text-[#13a4ec] dark:hover:text-[#0b8cdb]">
          View&nbsp;Outfit
          <span className="material-symbols-outlined ml-1 group-hover/card:translate-x-1 transition-transform">
            arrow_forward
          </span>
        </div>
      </div>
    </article>
  );
});

export default OutfitCard;
