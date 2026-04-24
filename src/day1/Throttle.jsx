import { useEffect, useRef, useState } from "react";

function useThrottle(callback, delay) {
  const lastCall = useRef(0);

  return () => {
    const now = Date.now();

    if (now - lastCall.current >= delay) {
      lastCall.current = now;
      callback();
    }
  };
}

export default function ScrollWithThrottle() {
  const [scrollY, setScrollY] = useState(0);

  const handleScroll = useThrottle(() => {
    setScrollY(window.scrollY);
     console.log("Scroll:", window);
    console.log("Scroll:", window.scrollY);
  }, 3000);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  return (
    <div style={{ height: "2000px" ,backgroundColor:"burlywood"}}>
      <h2>ScrollY: {scrollY}</h2>
    </div>
  );
}