import { memo } from "react";
import { BackHome } from "../../components"
const TermsOfService = memo(function TermsOfService({ className = "" }) {
  const termBlock = [
    {
      number: 1,
      title: "Acceptance of Terms",
      text: 'By accessing or using WeatherWear (the "Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, do not use the Service.',
    },
    {
      number: 2,
      title: "Description of Service",
      text: "WeatherWear provides weather information and outfit recommendations based on local weather conditions. The Service may include updates, enhancements, and new features, subject to these Terms.",
    },
    {
      number: 3,
      title: "User Responsibilities",
      text: "You are responsible for your use of the Service and for any content you provide, including compliance with applicable laws. You must not misuse the Service, including interfering with its normal operation or attempting to access it using a method other than the interface provided.",
    },
    {
      number: 4,
      title: "Acceptable Use",
      text: "You agree not to use the Service for any unlawful purpose or in any way that could harm, disable, overburden, or impair it. Prohibited activities include, but are not limited to, transmitting malicious code, engaging in unauthorized access, and violating the privacy of others.",
    },
    {
      number: 5,
      title: "Intellectual Property",
      text: "All content and materials available on the Service, including but not limited to text, graphics, logos, and software, are the property of WeatherWear or its licensors and are protected by copyright, trademark, and other intellectual-property laws.",
    },
    {
      number: 6,
      title: "Disclaimers",
      text: 'The Service is provided "as is" and "as available" without warranties of any kind, either express or implied, including, but not limited to, implied warranties of merchantability, fitness for a particular purpose, or non-infringement. WeatherWear does not warrant that the Service will be uninterrupted or error-free.',
    },
    {
      number: 7,
      title: "Limitations of Liability",
      text: "To the fullest extent permitted by law, WeatherWear shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses, resulting from (a) your access to or use of or inability to access or use the Service; (b) any conduct or content of any third party on the Service; (c) any content obtained from the Service; and (d) unauthorized access, use, or alteration of your transmissions or content.",
    },
    {
      number: 8,
      title: "Termination",
      text: "WeatherWear may terminate or suspend your access to the Service immediately, without prior notice or liability, for any reason whatsoever, including, without limitation, if you breach the Terms.",
    },
    {
      number: 9,
      title: "Governing Law",
      text: "These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which WeatherWear is established, without regard to its conflict-of-law provisions.",
    },
    {
      number: 10,
      title: "Changes to Terms",
      text: "WeatherWear reserves the right, at its sole discretion, to modify or replace these Terms at any time. We will provide notice of any material changes. Your continued use of the Service after any such changes constitutes your acceptance of the new Terms.",
    },
    {
      number: 11,
      title: "Contact Information",
      text: (
        <>
          If you have any questions about these Terms, please contact us at{" "}
          <a
            href="mailto:support@weatherwear.com"
            className="text-primary hover:underline"
          >
            support@weatherwear.com
          </a>
          (fake email).
        </>
      ),
    },
  ];
  return (
    <section
      className={`flex-1 bg-slate-50 px-4 sm:px-6 lg:px-8 py-12 dark:bg-[#101c22] dark:text-slate-100 ${className}`}
      role="main"
      aria-labelledby="tos-heading"
    >
      <div className="mx-auto max-w-4xl">
        <BackHome />
        {/* Title */}
        <header className="mb-10 text-center">
          <h1
            id="tos-heading"
            className="text-4xl font-bold tracking-tighter text-slate-900 sm:text-5xl dark:text-white"
          >
            Terms of Service
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Last updated: October&nbsp;26,&nbsp;2023
          </p>
        </header>

        {/* Terms content */}
        <article className="space-y-8 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          {termBlock.map(({ number, title, text }) => (
            <TermBlock key={number} number={number} title={title} text={text} />
          ))}
        </article>
      </div>
    </section>
  );
});

const TermBlock = memo(function TermBlock({ number, title, text }) {
  return (
    <div
      className="space-y-2 dark:text-slate-100"
      role="region"
      aria-labelledby={`term-${number}`}
    >
      <h2
        id={`term-${number}`}
        className="text-2xl font-bold text-slate-800 dark:text-white"
      >
        {number}. {title}
      </h2>
      <p className="dark:text-slate-300">{text}</p>
    </div>
  );
});

export default TermsOfService;
