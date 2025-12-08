import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useQueryClient } from "@tanstack/react-query"; //for change state global
import { useQuery } from "@tanstack/react-query"; //access cache authUser

export default function Home() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const queryClient = useQueryClient();

  const handleLogout = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/logout",
        {},
        { withCredentials: true }
      );

      setMessage(res.data.message || "Logout successful");
      queryClient.setQueryData(["authUser"], null); //change state
      // Redirect to login page after logout
      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (error) {
      setMessage("Logout failed. Try again.");
    }
  };

  // access condition
  const { data: authUser, isLoading } = useQuery({
    queryKey: ["authUser"],
    // queryFn: fetchUser, // same function used in App
  });

  if (isLoading) return <div>Loading...</div>;

  <h1>Welcome, {authUser?.username}</h1>;
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center">
      <h1 className="text-2xl font-bold mb-4">🏠 Home Page</h1>

      <div className="space-x-4 mb-4">
        <Link
          to="/login"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Login
        </Link>

        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
          Logout
        </button>
      </div>

      {message && <p className="text-sm text-gray-700 mt-2">{message}</p>}
      {authUser && <p>authUser Logged</p>}
    </div>
  );
}
