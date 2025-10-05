import { useAuth } from "@clerk/clerk-react";
import { useEffect } from "react";
import { indexRoute } from "../utils/constants";
import { useNavigate } from "react-router-dom";

const useRequireAuth = () => {
  const navigate = useNavigate();
  const { isLoaded, isSignedIn } = useAuth();
  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      navigate(indexRoute, { replace: true });
    }
  }, [isLoaded, isSignedIn, navigate]);
};

export default useRequireAuth;
