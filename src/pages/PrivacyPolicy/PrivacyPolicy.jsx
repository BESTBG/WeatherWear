import { memo } from "react";
import { BackHome } from "../../components"

const PrivacyPolicy = memo(function PrivacyPolicy({ className = "" }) {
  const policyBlock = [
    {
      number: 1,
      title: "Data Collection",
      text: "We collect information to provide and improve our services. This includes personal data such as your location, weather preferences, and usage patterns. We also collect non-personal data like device information and app-performance metrics.",
    },
    {
      number: 2,
      title: "Data Usage",
      text: "Your data is used to personalize weather recommendations, improve app functionality, and communicate updates. We do not sell your personal information to third parties.",
    },
    {
      number: 3,
      title: "Data Storage and Protection",
      text: "We employ industry-standard security measures to protect your data from unauthorized access, alteration, or disclosure. Data is stored on secure servers and access is restricted to authorized personnel.",
    },
    {
      number: 4,
      title: "Cookies and Tracking Technologies",
      text: "We use cookies and similar technologies to enhance user experience, analyze app usage, and personalize content. You can manage cookie preferences through your device settings.",
    },
    {
      number: 5,
      title: "Third-Party Services",
      text: "We may use third-party services for analytics, advertising, and other functions. These services have their own privacy policies, and we encourage you to review them.",
    },
    {
      number: 6,
      title: "User Rights",
      text: (
        <>
          You have the right to access, correct, or delete your personal data.
          Contact us at{" "}
          <a
            href="mailto:support@weatherwear.com"
            className="text-primary hover:underline dark:hover:opacity-90"
          >
            support@weatherwear.com
          </a>{" "}(fake email)
          to exercise these rights. We will respond to your request within a
          reasonable timeframe.
        </>
      ),
    },
    {
      number: 7,
      title: "Policy Updates",
      text: "We may update this privacy policy periodically. Changes will be posted on our website and within the app. Your continued use of the app constitutes acceptance of the updated policy.",
    },
  ];
  return (
    <section
      className={`flex-1 px-6 sm:px-10 lg:px-10 py-12 dark:bg-[#101c22] dark:text-slate-100 ${className}`}
      role="main"
      aria-labelledby="privacy-heading"
    >
      <div className="mx-auto max-w-4xl bg-white dark:bg-slate-900/60 dark:text-slate-100">
        <BackHome />
        {/* Header */}
        <header className="mb-10 text-center">
          <h1
            id="privacy-heading"
            className="text-4xl font-bold tracking-tighter text-slate-900 sm:text-5xl dark:text-white"
          >
            Privacy Policy
          </h1>
          <p className="mt-4 text-slate-500 dark:text-slate-400">
            Last updated: September 11, 2025
          </p>
        </header>

        {/* Policy Sections */}
        <article className="space-y-8 px-2 sm:px-0 text-slate-600 dark:text-slate-300">
          {policyBlock.map((info) => (
            <PolicyBlock
              key={info.number}
              number={info.number}
              title={info.title}
              text={info.text}
            />
          ))}
        </article>
      </div>
    </section>
  );
});

const PolicyBlock = memo(function PolicyBlock({ number, title, text }) {
  return (
    <div
      className="space-y-4 dark:text-slate-100"
      role="region"
      aria-labelledby={`section-${number}`}
    >
      <h2
        id={`section-${number}`}
        className="text-2xl font-bold text-slate-800 dark:text-white"
      >
        {number}. {title}
      </h2>
      <p className="leading-relaxed dark:text-slate-300">{text}</p>
    </div>
  );
});

export default PrivacyPolicy;
