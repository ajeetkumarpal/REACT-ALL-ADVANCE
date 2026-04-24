import React, { useLayoutEffect, useRef, useState } from "react";

const Box = () => {
  const boxRef = useRef();
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const h = boxRef.current.offsetHeight;
    setHeight(h);
  }, []);

  return (
    <div>
      <div ref={boxRef} style={{ padding: "20px", background: "lightblue" }}>
        Hello Box
      </div>

      <p>Height: {height}px</p>
    </div>
  );
};

export default Box;