import { createContext, useState } from "react";
import { loginUser, registerUser, getMe } from "../api/endpoints";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    const res = await loginUser({ email, password });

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

  return (
    <AuthContext.Provider value={{ user, login, register, fetchMe }}>
      {children}
    </AuthContext.Provider>
  );
};