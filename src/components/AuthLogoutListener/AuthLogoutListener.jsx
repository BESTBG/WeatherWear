import { memo, useEffect } from "react";
import { useClerk } from "@clerk/clerk-react";
import { CITY_NAME } from "../../utils/constants";

const AuthLogoutListener = memo(function AuthLogoutListener() {
  const clerk = useClerk();

  useEffect(() => {
    const unsubscribe = clerk.addListener(({ user, session, client }) => {
      if (!user || !session) {
        sessionStorage.removeItem(CITY_NAME);
      }
    });

    return () => unsubscribe();
  }, [clerk]);

  return null;
});

export default AuthLogoutListener;
