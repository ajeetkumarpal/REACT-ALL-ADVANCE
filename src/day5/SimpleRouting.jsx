import React from "react";
import { NavLink } from "react-router-dom";

const SimpleRouting = () => {
  const navHandler = (isActive) => {
 return  (isActive)
      ? "relative after:h-0.5 after:w-full  after:content-[''] after:bottom-0 after:left-0 after:bg-blue-500 after:absolute "
      : "text-green-500";
  };
  return (
    <div className="flex justify-center flex-wrap gap-3 sm:gap-5">
      <NavLink to={"/"} className={({ isActive }) => navHandler(isActive)}>Home</NavLink>
      <NavLink  to={"/about"} className={({ isActive }) => navHandler(isActive)}>
        About
      </NavLink>
      <NavLink  to={"/contact"} className={({ isActive }) => navHandler(isActive)}>
        Contact
      </NavLink>
      <NavLink to={"/service"} className={({ isActive }) => navHandler(isActive)}>
        Service
      </NavLink>
    </div>
  );
};

export default SimpleRouting;
