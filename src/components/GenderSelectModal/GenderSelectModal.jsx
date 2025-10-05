import { memo } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";

const GenderSelectModal = memo(function GenderSelectModal({
  isOpen,
  onClose,
  onSelect,
  saving = false,
  error = "",
}) {
  const options = [
    { label: "Male", value: "male", icon: "male" },
    { label: "Female", value: "female", icon: "female" },
    { label: "Transgender", value: "transgender", icon: "transgender" },
  ];

  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 dark:bg-black/60"
        aria-hidden="true"
      />
      {/* Panel */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="w-full max-w-lg rounded-2xl bg-[var(--card-background)] p-8 text-center shadow-2xl dark:bg-slate-900/60 dark:border dark:border-white/10 dark:text-slate-100">
          <DialogTitle>
            <span
              id="gender-select-title"
              className="mb-6 text-3xl font-bold tracking-tighter text-[var(--text-primary)] dark:text-white"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Select Gender
            </span>
          </DialogTitle>

          {error ? (
            <p
              className="mb-4 text-sm text-red-600 dark:text-red-400"
              role="alert"
            >
              {error}
            </p>
          ) : null}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onSelect(opt.value)}
                disabled={saving}
                className="group/card transform cursor-pointer rounded-xl border-2 border-transparent bg-white p-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-[var(--primary-color)] hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:ring-offset-2 dark:bg-slate-900 dark:text-slate-100 dark:border-white/10 dark:hover:border-[#13a4ec] dark:focus:ring-[#13a4ec] dark:focus:ring-offset-[#101c22]"
                aria-label={`Select ${opt.label}`}
              >
                <div className="flex flex-col items-center p-6">
                  <span className="material-symbols-outlined mb-3 text-5xl text-[var(--primary-color)] dark:text-[#13a4ec]">
                    {opt.icon}
                  </span>
                  <h3
                    className="text-xl font-semibold text-[var(--text-primary)] dark:text-white"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {opt.label}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
});

export default GenderSelectModal;
