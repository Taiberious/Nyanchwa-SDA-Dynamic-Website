import { createContext, useContext, useState } from "react";
import { loginUser, registerUser, getMe, googleAuthAPI } from "../api/endpoints";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    const res = await loginUser({ email, password });

    localStorage.setItem("token", res.data.token);
    setUser(res.data.user);

    return res.data;
  };

  const loginWithGoogle = async (googleToken) => {
    const res = await googleAuthAPI({ token: googleToken });

    localStorage.setItem("token", res.data.token);
    setUser(res.data.user);

    return res.data;
  };

  const register = async (data) => {
    const res = await registerUser(data);
    return res.data;
  };

  const fetchMe = async () => {
    const token = localStorage.getItem("token");

    if (!token) return;

    const res = await getMe();
    setUser(res.data);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, loginWithGoogle, register, fetchMe, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};