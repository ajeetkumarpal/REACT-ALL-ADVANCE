import React, { useState } from "react";
import ModeContext  from "./contextMode";
const StoreContext = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);
  const value = {
    darkMode,
    setDarkMode,
  };
  return (
    <ModeContext.Provider value={value}>
     {children}
    </ModeContext.Provider>
  );
};

export default StoreContext;
