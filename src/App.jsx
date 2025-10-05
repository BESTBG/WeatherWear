import { memo, useEffect } from "react";
import LandingPage from "./pages/LandingPage/LandingPage";
import { useAuth } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import LoadingState from "./components/Loading/Loading";
import { mainRoute } from "./utils/constants";

const App = memo(function App({ className = "" }) {
  const navigate = useNavigate();
  const { isSignedIn, isLoaded } = useAuth();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      navigate(mainRoute, { replace: true });
      return;
    }
  }, [isLoaded, isSignedIn, navigate]);

  if(!isLoaded) {
    return <LoadingState />
  }
  return <LandingPage />;
});

export default App;
