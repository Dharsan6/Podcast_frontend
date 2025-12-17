import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Login from "../pages/Login";
import Register from "../pages/Register";

export default function AuthWrapper({ children }) {
  const { isAuthenticated } = useAuth();
  const [showLogin, setShowLogin] = useState(true);

  if (isAuthenticated) {
    return children;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex justify-center pt-8">
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setShowLogin(true)}
            className={`px-6 py-2 rounded-lg font-medium ${
              showLogin 
                ? "bg-blue-600 text-white" 
                : "bg-white text-gray-600 border"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setShowLogin(false)}
            className={`px-6 py-2 rounded-lg font-medium ${
              !showLogin 
                ? "bg-blue-600 text-white" 
                : "bg-white text-gray-600 border"
            }`}
          >
            Register
          </button>
        </div>
      </div>
      
      {showLogin ? <Login /> : <Register />}
    </div>
  );
}