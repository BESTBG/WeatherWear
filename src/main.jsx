import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ClerkProvider } from "@clerk/clerk-react";
import { lazy } from "react";
import { Provider } from "react-redux";
import { store } from "./app/store.js"
import 'material-symbols';
import "./index.css";
const Layout = lazy(() => import("./Layout.jsx"));
const App = lazy(() => import("./App.jsx"));
const About = lazy(() => import("./pages/About/About.jsx"))
const Contact = lazy(() => import("./pages/Contact/Contact.jsx"))
const NotFoundPage = lazy(() => import("./pages/NotFound/NotFound.jsx"))
const OutfitTypePage = lazy(() => import("./pages/OutfitType/OutfitType.jsx"))
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy/PrivacyPolicy.jsx"))
const SettingsPage = lazy(() => import("./pages/Settings/Settings.jsx"))
const TermsOfService = lazy(() => import("./pages/TermsOfServices/TermsOfServices.jsx"))
const Weather = lazy(() => import("./pages/Weather/Weather.jsx"))
const WeatherMainContent = lazy(() => import("./pages/WeatherMainContent/WeatherMainContent.jsx"))

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error(
    "Missing Publishable Key. Please add VITE_CLERK_PUBLISHABLE_KEY to your .env file"
  );
}

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
  <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<App />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-of-services" element={<TermsOfService />} />
          <Route path="home" element={<WeatherMainContent />} />
          <Route path="weather" element={<Weather />} />
          <Route path="weather/:outfitType" element={<OutfitTypePage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </ClerkProvider>
  </Provider>
);
