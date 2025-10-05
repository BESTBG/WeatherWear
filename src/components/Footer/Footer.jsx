import { memo } from "react";
import { Link } from "react-router-dom";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-services" },
];

const Footer = memo(function Footer({ className = "" }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={`w-full bg-slate-100 border-t border-slate-200 dark:bg-[#0f172a] dark:border-slate-800/80 ${className}`}
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <nav
            className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-300"
            role="navigation"
            aria-label="Footer navigation"
          >
            {footerLinks.map((link) => (
              <Link
                to={link.href}
                key={link.label}
                className="transition-colors hover:text-primary dark:hover:text-[#13a4ec]"
                rel="noopener noreferrer"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="text-sm text-slate-500 text-center md:text-right dark:text-slate-400">
            © {currentYear} WeatherWear. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
