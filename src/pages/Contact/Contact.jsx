import { memo, useRef, useState } from "react";
import { BackHome } from "../../components";
import emailjs from "@emailjs/browser";

const templateid = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const serviceid = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const publicid = import.meta.env.VITE_EMAILJS_PUBLIC_ID;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = (values) => {
  const errors = {};

  // Name: required, 2-80 chars, letters/numbers/basic punctuation
  if (!values.name?.trim()) {
    errors.name = "Name is required.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (values.name.trim().length > 80) {
    errors.name = "Name must be 80 characters or fewer.";
  }

  // Email: required, pattern
  if (!values.email?.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  // Subject: required, 3-120 chars
  if (!values.subject?.trim()) {
    errors.subject = "Subject is required.";
  } else if (values.subject.trim().length < 3) {
    errors.subject = "Subject must be at least 3 characters.";
  } else if (values.subject.trim().length > 120) {
    errors.subject = "Subject must be 120 characters or fewer.";
  }

  // Message: required, 10-2000 chars
  if (!values.message?.trim()) {
    errors.message = "Message is required.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  } else if (values.message.trim().length > 2000) {
    errors.message = "Message must be 2000 characters or fewer.";
  }

  return errors;
};

const ContactCard = memo(function ContactCard({
  icon,
  title,
  subtitle,
  href,
  children,
}) {
  const Wrapper = href ? "a" : "div";
  const _className =
    "flex items-center gap-4 rounded-lg bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:bg-slate-900/60 dark:text-slate-100 dark:ring-1 dark:ring-white/10 dark:shadow-[0_10px_28px_-6px_rgba(0,0,0,0.5)] dark:hover:shadow-lg";
  const _rel = href?.startsWith("http") ? "noopener noreferrer" : undefined;
  const _target = href?.startsWith("http") ? "_blank" : undefined;

  const contents = (
    <>
      {" "}
      <div className="flex size-12 items-center justify-center rounded-lg bg-sky-100 dark:bg-slate-900/60 dark:text-slate-100 text-slate-700">
        <span className="material-symbols-outlined">{icon}</span>
      </div>
      <div className={href ? "flex-1" : ""}>
        <p
          id={title}
          className="font-semibold dark:text-slate-100 text-slate-900"
        >
          {title}
        </p>
        <p className="dark:text-slate-300 text-slate-600">{subtitle}</p>
        {children}
      </div>
    </>
  );

  return href ? (
    <Wrapper
      href={href}
      className={_className}
      rel={_rel}
      target={_target}
      aria-labelledby={title}
    >
      {contents}
    </Wrapper>
  ) : (
    <Wrapper
      className={_className}
      rel={_rel}
      target={_target}
      aria-labelledby={title}
    >
      {contents}
    </Wrapper>
  );
});

const SocialLinks = () => (
  <div className="flex gap-2">
    {[
      {
        name: "Linkedin",
        icon: socialSvg.linkedin,
        href: "#",
      },
      {
        name: "GitHub",
        icon: socialSvg.github,
        href: "#",
      },
    ].map(({ name, icon, href }) => (
      <a
        key={name}
        href={href}
        target="_blank"
        className="text-slate-500 transition-colors hover:text-primary
                 dark:text-slate-300 dark:hover:text-[#13a4ec]
                 dark:focus:outline-none dark:focus:ring-2 dark:focus:ring-[#13a4ec]/60 dark:focus:ring-offset-2 dark:focus:ring-offset-[#101c22]"
        aria-label={name}
        rel="noopener noreferrer"
      >
        {icon}
      </a>
    ))}
    {}
  </div>
);

const Contact = memo(function Contact({ className = "" }) {
  const form = useRef(null);
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");

  const update = (field) => (e) => {
    const v = e.target.value;
    setValues((s) => ({ ...s, [field]: v }));
  };

  const onBlur = (field) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((prev) => {
      const next = { ...prev };
      const fieldErrors = validate(values);
      next[field] = fieldErrors[field];
      return next;
    });
  };

  const validateAll = () => {
    const v = validate(values);
    setErrors(v);
    return v;
  };

  const firstInvalidId = () => {
    if (errors.name) return "name";
    if (errors.email) return "email";
    if (errors.subject) return "subject";
    if (errors.message) return "message";
    return null;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });

    const v = validateAll();
    if (Object.keys(v).length > 0) {
      const bad = firstInvalidId();
      if (bad && form.current) {
        const el = form.current.querySelector(`#${bad}`);
        if (el) el.focus();
      }
      setStatus("error");
      setSubmitError("Please fix the errors highlighted below.");
      return;
    }

    try {
      setStatus("sending");
      setSubmitError("");

      await emailjs.sendForm(serviceid, templateid, form.current, {
        publicKey: publicid,
      });

      setStatus("sent");
      setValues({ name: "", email: "", subject: "", message: "" });
      setTouched({});
      setErrors({});
      form.current?.reset();
    } catch (err) {
      console.error("FAILED...", err);
      setStatus("error");
      setSubmitError("Failed to send message. Please try again.");
    }
  };

  const isInvalid = (field) => Boolean(touched[field] && errors[field]);

  return (
    <section
      className={`flex-1 bg-gray-50 px-4 py-16 sm:px-6 lg:px-8 dark:bg-[#101c22] dark:text-slate-100 ${className}`}
      role="main"
      aria-label="Contact WeatherWear"
    >
      <div className="max-w-6xl mx-auto">
        <BackHome />
      </div>

      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2 lg:gap-24">
        {/* Left column */}
        <div className="flex flex-col">
          <header className="mb-8">
            <h1 className="text-4xl font-bold tracking-tighter text-slate-900 sm:text-5xl dark:text-white">
              Get in Touch
            </h1>
            <p className="mt-4 max-w-xl text-lg text-slate-600 dark:text-slate-300">
              We're here to help! Reach out to us with any questions, feedback,
              or concerns. Our team is dedicated to providing you with the best
              possible experience.
            </p>
          </header>

          <div className="space-y-6">
            <ContactCard
              icon="mail"
              title="Email"
              href="#"
            />

            <ContactCard icon="public" title="Social Media">
              <SocialLinks className="dark:text-slate-200" />
            </ContactCard>
          </div>
        </div>

        {/* Right column – form */}
        <div className="rounded-lg bg-white p-8 shadow-lg lg:p-12 dark:bg-slate-900/60 dark:border dark:border-white/10 dark:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.55)]">
          <form
            ref={form}
            noValidate
            className="space-y-6"
            onSubmit={onSubmit}
            aria-describedby="form-status"
          >
            {status !== "idle" && (
              <p
                id="form-status"
                role="alert"
                aria-live="assertive"
                className={`text-sm ${
                  status === "error" ? "text-red-600" : "text-green-600"
                }`}
              >
                {status === "error"
                  ? submitError
                  : status === "sent"
                  ? "Message sent successfully."
                  : "Sending..."}
              </p>
            )}

            {[
              {
                name: "name",
                type: "text",
                placeholder: "Your Name",
                autoComplete: "name",
              },
              {
                name: "email",
                type: "email",
                placeholder: "Your Email",
                autoComplete: "email",
                inputMode: "email",
              },
              {
                name: "subject",
                type: "text",
                placeholder: "Your Subject",
                autoComplete: "subject",
              },
            ].map((obj) => {
              const err = isInvalid(obj.name) ? errors[obj.name] : "";
              const describedBy = err ? `${obj.name}-error` : undefined;

              return (
                <div key={obj.name}>
                  <Input
                    id={obj.name}
                    name={obj.name}
                    type={obj.type}
                    placeholder={obj.placeholder}
                    autoComplete={obj.autoComplete}
                    inputMode={obj.inputMode}
                    value={values[obj.name]}
                    onChange={update(obj.name)}
                    onBlur={onBlur(obj.name)}
                    aria-invalid={isInvalid(obj.name) ? "true" : "false"}
                    aria-describedby={describedBy}
                    hasError={Boolean(err)}
                  />
                  <FieldError id={`${obj.name}-error`} message={err} />
                </div>
              );
            })}

            <div>
              <Textarea
                id="message"
                name="message"
                rows={8}
                placeholder="Enter your message"
                value={values.message}
                onChange={update("message")}
                onBlur={onBlur("message")}
                aria-invalid={isInvalid("message") ? "true" : "false"}
                aria-describedby={
                  isInvalid("message") ? "message-error" : undefined
                }
                hasError={isInvalid("message")}
              />
              <FieldError
                id="message-error"
                message={isInvalid("message") ? errors.message : ""}
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-4 w-full rounded-lg bg-primary cursor-pointer px-5 py-3 font-medium text-white transition-colors hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:bg-[#13a4ec] dark:hover:brightness-110 dark:focus:ring-[#13a4ec] dark:focus:ring-offset-[#101c22] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
});

const FieldError = ({ id, message }) => (
  <p
    id={id}
    role={message ? "alert" : undefined}
    aria-live={message ? "assertive" : undefined}
    className={`mt-1 text-sm ${message ? "text-red-600" : "text-transparent"}`}
  >
    {message || "."}
  </p>
);

const Input = ({
  id,
  name,
  type,
  placeholder,
  value,
  onChange,
  onBlur,
  autoComplete,
  inputMode,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  hasError,
}) => (
  <input
    id={id}
    name={name}
    type={type}
    placeholder={placeholder}
    autoComplete={autoComplete}
    inputMode={inputMode}
    value={value}
    onChange={onChange}
    onBlur={onBlur}
    aria-invalid={ariaInvalid}
    aria-describedby={ariaDescribedBy}
    className={`form-input w-full rounded-lg border-2 p-3 text-sm focus:ring-2 focus:ring-offset-2
      border-gray-200 focus:border-primary focus:ring-primary
      dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:border-slate-700
      dark:focus:ring-[#13a4ec] dark:focus:ring-offset-[#101c22] dark:focus:border-[#13a4ec]
      ${
        hasError
          ? "border-red-500 focus:border-red-500 focus:ring-red-500 dark:border-red-500 dark:focus:ring-red-500"
          : ""
      }`}
    required
  />
);

const Textarea = ({
  id,
  name,
  rows,
  placeholder,
  value,
  onChange,
  onBlur,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  hasError,
}) => (
  <textarea
    id={id}
    name={name}
    rows={rows}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    onBlur={onBlur}
    aria-invalid={ariaInvalid}
    aria-describedby={ariaDescribedBy}
    className={`form-textarea w-full resize-none rounded-lg border-2 p-3 text-sm focus:ring-2
      border-gray-200 focus:border-primary focus:ring-primary
      dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:border-slate-700
      dark:focus:ring-[#13a4ec] dark:focus:border-[#13a4ec]
      ${
        hasError
          ? "border-red-500 focus:border-red-500 focus:ring-red-500 dark:border-red-500 dark:focus:ring-red-500"
          : ""
      }`}
    required
  />
);

const socialSvg = {
  linkedin: (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="currentColor"
      version="1.1"
      id="Layer_1"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 382 382"
    >
      <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
      <g
        id="SVGRepo_tracerCarrier"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></g>
      <g id="SVGRepo_iconCarrier">
        {" "}
        <path d="M347.445,0H34.555C15.471,0,0,15.471,0,34.555v312.889C0,366.529,15.471,382,34.555,382h312.889 C366.529,382,382,366.529,382,347.444V34.555C382,15.471,366.529,0,347.445,0z M118.207,329.844c0,5.554-4.502,10.056-10.056,10.056 H65.345c-5.554,0-10.056-4.502-10.056-10.056V150.403c0-5.554,4.502-10.056,10.056-10.056h42.806 c5.554,0,10.056,4.502,10.056,10.056V329.844z M86.748,123.432c-22.459,0-40.666-18.207-40.666-40.666S64.289,42.1,86.748,42.1 s40.666,18.207,40.666,40.666S109.208,123.432,86.748,123.432z M341.91,330.654c0,5.106-4.14,9.246-9.246,9.246H286.73 c-5.106,0-9.246-4.14-9.246-9.246v-84.168c0-12.556,3.683-55.021-32.813-55.021c-28.309,0-34.051,29.066-35.204,42.11v97.079 c0,5.106-4.139,9.246-9.246,9.246h-44.426c-5.106,0-9.246-4.14-9.246-9.246V149.593c0-5.106,4.14-9.246,9.246-9.246h44.426 c5.106,0,9.246,4.14,9.246,9.246v15.655c10.497-15.753,26.097-27.912,59.312-27.912c73.552,0,73.131,68.716,73.131,106.472 L341.91,330.654L341.91,330.654z"></path>{" "}
      </g>
    </svg>
  ),
  github: (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.477 2 12.011c0 4.43
           3.066 8.169 7.28 9.387.528.096.721-.228.721-.504
           0-.248-.009-.898-.014-1.764-2.978.64-3.606-1.428-3.606-1.428-.481-1.22-1.173-1.547-1.173-1.547-.96-.656.073-.643.073-.643
           1.06.074 1.618 1.088 1.618 1.088.943 1.616 2.473
           1.15 3.075.878.096-.683.368-1.15.67-1.415-2.345-.264-4.81-1.17-4.81-5.211
           0-1.15.412-2.09 1.088-2.825-.11-.264-.47-1.335.103-2.784
           0 0 .886-.284 2.9 1.082a10.15 10.15 0 015.292 0c2.014-1.366
           2.9-1.082 2.9-1.082.573 1.449.213 2.52.103
           2.784.676.735 1.088 1.674 1.088 2.825
           0 4.05-2.47 4.945-4.822 5.202.38.328.715.972.715
           1.959 0 1.415-.013 2.556-.013 2.898 0 .278.19.606.726.502C18.938
           20.177 22 16.44 22 12.01C22 6.477 17.523 2 12 2z"
      />
    </svg>
  ),
};

export default Contact;
