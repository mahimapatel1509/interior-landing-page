import { createContext, useState } from "react";

export const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const themeClasses = theme === "dark"
    ? "bg-black text-white"
    : "bg-white text-black";
console.log(theme)
  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
       themeClasses
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;