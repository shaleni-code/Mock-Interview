import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  registerUser,
} from "../api/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    setLoading(false);

  }, []);

  // ==========================
  // LOGIN
  // ==========================

  const login = (userData, token = null) => {

    setUser(userData);

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

    if (token) {
      localStorage.setItem(
        "token",
        token
      );
    }

  };

  // ==========================
  // REGISTER
  // ==========================

  const register = async (
    fullname,
    email,
    password
  ) => {

    return await registerUser({
      fullname,
      email,
      password,
    });

  };

  // ==========================
  // LOGOUT
  // ==========================

  const logout = () => {

    localStorage.removeItem("user");
    localStorage.removeItem("token");

    setUser(null);

  };

  return (

    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
      }}
    >

      {children}

    </AuthContext.Provider>

  );

};

export const useAuth = () => useContext(AuthContext);