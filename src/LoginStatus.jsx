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
    <div className="card">
      {isLoggedIn ? (
        <>
          <div className="icon-wrapper icon-success">
            ✓
          </div>
          <h1>Welcome Back!</h1>
          <p>You are successfully logged in.</p>
          <button onClick={handleLogout} className="action-btn btn-logout">
            Logout
          </button>
        </>
      ) : (
        <>
          <div className="icon-wrapper icon-lock">
            🔒
          </div>
          <h1>Welcome!</h1>
          <p>Please log in to continue.</p>
          <button onClick={handleLogin} className="action-btn btn-login">
            Login
          </button>
        </>
      )}
    </div>
  );
}

export default LoginStatus;
