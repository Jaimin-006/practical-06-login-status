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
    <div className="w-full max-w-md bg-slate-800/90 backdrop-blur-md rounded-2xl p-8 border border-slate-700 shadow-2xl text-center">
      {isLoggedIn ? (
        <>
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center text-3xl mx-auto mb-4">
            ✓
          </div>
          <h1 className="text-2xl font-bold text-slate-100">Welcome Back!</h1>
          <p className="text-slate-400 text-sm mt-2 mb-6">You are successfully logged in.</p>
          <button
            onClick={handleLogout}
            className="w-full py-3.5 bg-rose-600 hover:bg-rose-500 text-white font-semibold rounded-xl shadow-lg shadow-rose-600/20 transition active:scale-95"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <div className="w-16 h-16 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center text-3xl mx-auto mb-4">
            🔒
          </div>
          <h1 className="text-2xl font-bold text-slate-100">Welcome!</h1>
          <p className="text-slate-400 text-sm mt-2 mb-6">Please log in to continue.</p>
          <button
            onClick={handleLogin}
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/20 transition active:scale-95"
          >
            Login
          </button>
        </>
      )}
    </div>
  );
}

export default LoginStatus;
