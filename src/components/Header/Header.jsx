import { memo, useEffect, useRef, useState } from "react";
import {
  SignedIn,
  SignedOut,
  UserButton,
  SignInButton,
  SignUpButton,
} from "@clerk/clerk-react";
import Logo from "../Logo/Logo";
import { Switch } from "@headlessui/react";
import { Link } from "react-router-dom";

const Header = memo(function Header({ className = "" }) {
  const switchRef = useRef();
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") ?? "light";
  });

  useEffect(() => {
    const html = document.querySelector("html");
    html.classList.remove("light", "dark");
    html.classList.add(theme);

    localStorage.setItem("theme", theme);
  }, [theme]);
  const handleSwitchClick = (e) => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <header
      className={`flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 px-10 py-4 dark:bg-[#101c22] dark:border-slate-800/80 dark:text-slate-100 ${className}`}
      role="banner"
    >
      <div className="header-logo">
        <Logo clickable={true} />
      </div>

      <nav
        className="header-nav"
        role="navigation"
        aria-label="User authentication"
      >
        <div className="flex items-center gap-4">
          <Switch
            ref={switchRef}
            onClick={handleSwitchClick}
            checked={theme === "dark"}
            className="group inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition data-checked:bg-blue-600 dark:bg-slate-700 dark:data-checked:bg-[#13a4ec]"
          >
            <span className="size-4 translate-x-1 rounded-full bg-white transition group-data-checked:translate-x-6 dark:bg-white" />
          </Switch>

          <SignedOut>
            <SignInButton>
              <button
                className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-slate-200 text-slate-800 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-slate-300 transition-colors dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                aria-label="Sign in to your account"
              >
                <span className="truncate">Log in</span>
              </button>
            </SignInButton>
            <SignUpButton>
              <button
                className="hidden sm:flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity dark:bg-[#13a4ec] dark:hover:brightness-110"
                aria-label="Create a new account"
              >
                <span className="truncate">Sign up</span>
              </button>
            </SignUpButton>
          </SignedOut>

          <SignedIn>
            <Link to={"/settings"}>
              <span className="material-symbols-outlined cursor-pointer">
                settings
              </span>
            </Link>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "h-10 w-10",
                  userButtonPopoverCard:
                    "bg-card border-border dark:bg-slate-900 dark:border-white/10",
                },
              }}
              showName={false}
            />
          </SignedIn>
        </div>
      </nav>
    </header>
  );
});

export default Header;
