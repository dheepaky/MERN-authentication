import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);


//

useAuth
Now in any component, just use the useAuth hook

import { useAuth } from "../context/AuthContext";

function Home() {
  const { authUser, setAuthUser } = useAuth();

  const handleLogout = async () => {
    await axios.post("/api/auth/logout", {}, { withCredentials: true });
    setAuthUser(null); // resets state globally
  };

  return (
    <div>
      <h1>Welcome, {authUser?.username || "Guest"}</h1>
      {authUser && <button onClick={handleLogout}>Logout</button>}
    </div>
  );
}
