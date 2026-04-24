import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./day5/Home";
import Pagination1 from "./day4/Pagination1";
import Pagination2 from "./day4/Pagination2";

import ReactWindow from "./day6/ReactWindow";
import ContextAPI from "./day6/ContextAPI";

// import { useContext } from "react";
import ModeContext from "./contextAPI/contextMode";
import ReduxMultiply from "./day6/ReduxMultiply";
import ErrorBoundary from "./day6/ErrorBoundry";
import SkeltonLoader from "./day7/SkeltonLoader";
import Loader from "./day7/SpinnerLoading";
import ReactQuery from "./day8/ReactQuery";
import InfiniteScroll from "./day6/InfiniteScroll";
import TransitionDemo from "./day2/Transition";

function App() {
      // const {darkMode}=useContext(ModeContext);
  return (
    // <div className={darkMode ? "dark" : ""}>
      <div>
     <div className="min-h-screen  bg-white text-black dark:bg-black dark:text-white flex items-center justify-center">
       {/* <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/page1/todo/:id" element={<Pagination1 />} />
        <Route path="/page2/" element={<Pagination2 />} />
      </Routes> */}


{/* <ReduxMultiply/>
     <ErrorBoundary>
       <ContextAPI/>
     </ErrorBoundary> */}
<TransitionDemo/>
     </div>
    </div>
  );
}

export default App;
