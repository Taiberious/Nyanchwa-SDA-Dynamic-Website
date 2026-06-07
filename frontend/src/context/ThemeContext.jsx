import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme] = useState("light");

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("theme-dark", "theme-forest", "theme-royal", "theme-light", "dark");
    root.classList.add("theme-light");
    localStorage.setItem("theme", "light");
  }, []);

  const toggleTheme = () => {
    // Locked to Emerald Green & White
  };

  return (
    <ThemeContext.Provider value={{ theme: "light", setTheme: () => {}, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
