import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { updateLocation } from "../features/weather/weatherContextSlice"; // adjust path
import { CITY_NAME } from "../utils/constants";

export default function useResolveCity({ isLoaded, isSignedIn, city }) {
  const dispatch = useDispatch();
  const [isIPLoading, setIsIPLoading] = useState(false);
  const [isIPError, setIsIPError] = useState(false);

  useEffect(() => {
    let alive = true;

    async function fetchLocation() {
      setIsIPLoading(true);
      setIsIPError(false);
      try {
        const res = await fetch("https://ipapi.co/json/");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (!alive) return;

        if (json?.city) {
          sessionStorage.setItem(CITY_NAME, json.city);
          localStorage.setItem(CITY_NAME, json.city);
          dispatch(updateLocation(json));
        }
      } catch (e) {
        if (alive) setIsIPError(true);
        // optional: console.error(e)
      } finally {
        if (alive) setIsIPLoading(false);
      }
    }

    // Guard: only run when Clerk is ready and user is signed in, and no city yet
    if (isLoaded && isSignedIn && city === null || !city) {
      fetchLocation();
    }

    return () => {
      alive = false;
    };
  }, [isLoaded, isSignedIn, city, dispatch]);

  return { isIPLoading, isIPError };
}
