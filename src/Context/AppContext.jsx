import { createContext, useEffect, useState } from "react";

export const AppContext = createContext();

export default function AppProvider({children}) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(null);

  async function getUser() {
    // find user, via the token
    const res = await fetch("/api/user", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();

    console.log(data);

    if (res.ok) {
      setUser(data);
    }

  }

  // run this command at application startup and when the token is changed: read user data from token
  useEffect(() => {
    if (token) {
      getUser();
      console.log("token changed, get user info");
    } else {
      console.log("no token, so no user");  
    }
  }, [token]);

  return (
    <AppContext.Provider value={{ token, setToken, user, setUser }}>
      {children}
    </AppContext.Provider>
  );
}