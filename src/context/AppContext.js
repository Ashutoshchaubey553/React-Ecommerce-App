import { createContext, useState } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [theme, setTheme] = useState("blue");

  return (
    <AppContext.Provider
      value={{
        cart,
        setCart,
        darkMode,
        setDarkMode,
        theme,
        setTheme,
      }}
    >
      <div className={`${theme} ${darkMode ? "dark" : ""}`}>
        {children}
      </div>
    </AppContext.Provider>
  );
}


