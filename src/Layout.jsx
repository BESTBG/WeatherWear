import React, { lazy, memo } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { AuthLogoutListener, Loading } from "./components";
const Header = lazy(() => import ("./components/Header/Header"));
const Footer = lazy(() => import ("./components/Footer/Footer"));

const Layout = memo(function Layout({
  hideHeader = false,
  hideFooter = false,
  className = "",
}) {
  const location = useLocation();

  // Reset scroll position on route change
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div
      className={`layout-wrapper min-h-screen flex flex-col dark:bg-[#101c22] dark:text-slate-100 ${className}`}
    >
      <AuthLogoutListener />
      {/* Skip Navigation for Screen Readers */}
      <Link
        to={"#main-content"}
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-white px-4 py-2 rounded z-50 dark:bg-[#0b8cdb] dark:text-white dark:focus:ring-2 dark:focus:ring-[#13a4ec]/60 dark:focus:ring-offset-2 dark:focus:ring-offset-[#101c22]"
      >
        Skip to main content
      </Link>

      {/* Header */}
      {!hideHeader && (
        <header className="layout-header dark:bg-transparent">
          <Header />
        </header>
      )}

      {/* Main Content */}
      <main
        id="main-content"
        className="layout-main flex-1 dark:bg-transparent"
        role="main"
        tabIndex={-1}
      >
        <React.Suspense
          fallback={
            <Loading />
          }
        >
          <Outlet />
        </React.Suspense>
      </main>

      {/* Footer */}
      {!hideFooter && (
        <footer className="layout-footer dark:bg-transparent">
          <Footer />
        </footer>
      )}
    </div>
  );
});

export default Layout;
