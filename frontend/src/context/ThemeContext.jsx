import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    // Remove existing classes
    root.classList.remove("theme-dark", "theme-forest", "theme-royal", "theme-light");
    // Add current theme class
    root.classList.add(`theme-${theme}`);
    
    // Also toggle standard Tailwind 'dark' class if theme is dark/forest/royal
    if (theme !== "light") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    
    localStorage.setItem("theme", theme);
    localStorage.setItem("dashboardTheme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const themes = ["dark", "forest", "royal", "light"];
    setTheme((prev) => {
      const nextIdx = (themes.indexOf(prev) + 1) % themes.length;
      return themes[nextIdx];
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
