import React, { useState } from "react";

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="w-full max-w-sm bg-white rounded-xl border border-gray-200 shadow-sm p-6 text-center">
      {isLoggedIn ? (
        <>
          <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xl font-bold mx-auto mb-3">
            ✓
          </div>
          <h1 className="text-xl font-bold text-gray-800">Welcome Back!</h1>
          <p className="text-gray-600 text-sm mt-1 mb-5">You are successfully logged in.</p>
          <button
            onClick={handleLogout}
            className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium text-sm rounded-lg transition"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xl font-bold mx-auto mb-3">
            🔒
          </div>
          <h1 className="text-xl font-bold text-gray-800">Welcome!</h1>
          <p className="text-gray-600 text-sm mt-1 mb-5">Please log in to continue.</p>
          <button
            onClick={handleLogin}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-lg transition"
          >
            Login
          </button>
        </>
      )}
    </div>
  );
}

export default LoginStatus;
