import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const AuthProvidter = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (name) => {
    setUser(name);
  };
  const logOut = (name) => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvidter;
