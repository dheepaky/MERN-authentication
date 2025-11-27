import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import Signin from "./auth/Signin";
import Home from "./Home";
import axios from "axios"; 
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

function App() {
  // const [authUser, setAuthUser] = useState(null);
  // const [loading, setLoading] = useState(true);

  // const fetchUser = async () => {
  //   try {
  //     const res = await axios.get("http://localhost:5000/api/auth/getme", {
  //       withCredentials: true,
  //     });
  //     setAuthUser(res.data.user);
  //   } catch (error) {
  //     setAuthUser(null);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   fetchUser();
  // }, []);

  // if (loading) return <div>Loading...</div>;

  const { data: authUser, isLoading } = useQuery({
    queryKey: ["authUser"],
    queryFn: async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/getme", {
          credentials: "include",
        });
        const data = await res.json();
        if (data.error) return null;
        if (!res.ok) {
          throw new Error(data.error || "Something went wrong");
        }
        console.log("authUser is here:", data);
        return data;
      } catch (error) {
        throw new Error(error);
      }
    },
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <p>Loading.......</p>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={!authUser ? <Signin /> : <Navigate to="/" />}
        />
      </Routes>
    </Router>
  );
}

export default App;
