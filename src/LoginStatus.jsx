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
    <div className="w-full max-w-sm bg-white rounded-2xl border border-emerald-100 shadow-xl p-8 text-center">
      {isLoggedIn ? (
        <>
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl font-bold mx-auto mb-4 border border-emerald-200">
            ✓
          </div>
          <h1 className="text-2xl font-extrabold text-emerald-950">Welcome Back!</h1>
          <p className="text-emerald-700 text-sm mt-1 mb-6">You are successfully logged in.</p>
          <button
            onClick={handleLogout}
            className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm rounded-xl shadow-md shadow-rose-600/20 transition active:scale-95"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center text-2xl font-bold mx-auto mb-4 border border-slate-200">
            🔒
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">Welcome!</h1>
          <p className="text-slate-600 text-sm mt-1 mb-6">Please log in to continue.</p>
          <button
            onClick={handleLogin}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-xl shadow-md shadow-emerald-600/20 transition active:scale-95"
          >
            Login
          </button>
        </>
      )}
    </div>
  );
}

export default LoginStatus;
