import React, { useContext } from "react";
import { ModeContext } from "../contextAPI/contextMode";
// useLayoutEffect,useMemo,useCallback,forard ref,state Optimization
const Hook1 = () => {
  const { darkMode, setDarkMode } = useContext(ModeContext);

  const modeHandler = () => {
    setDarkMode((prev) => !prev);
  };
  return (
    <div className={darkMode ? "bg-black text-white" : ""}>
      <p>
        useState async hota hai and e auto batching kar ke ek render me sara
        stae ko update karta hai esme ham prev=&gt;prev+1 e bbhi use kar skate
        hai
      </p>
      <p>
        useEffect async hota hai and e render and paoint ke bad run hota hai
        mostly api,settiemout,clear interval ke liye karte hai
      </p>
      <button
        className="py-1 px-4 bg-gray-200 rounded-md "
        onClick={modeHandler}
      >
        Dark Mode
      </button>
    </div>
  );
};

export default Hook1;
