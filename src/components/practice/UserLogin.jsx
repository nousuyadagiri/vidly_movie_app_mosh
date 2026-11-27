import React, { useState } from "react";

const UserLogin = () => {
  const [user, setUser] = useState(false);
  const login = () => {
    setUser({ name: "Nousu", email: "nousuyadagiri@gmail.com" });
  };
  const logout = () => {
    setUser(null);
  };
  return (
    <div>
      {user ? (
        <div>
          <h4>Hello there {user.name}</h4>
          <button type="button" className="btn btn-primary" onClick={logout}>
            logout
          </button>
        </div>
      ) : (
        <div>
          <h4>Please login</h4>
          <button type="button" className="btn btn-primary" onClick={login}>
            login
          </button>
        </div>
      )}
    </div>
  );
};

export default UserLogin;
