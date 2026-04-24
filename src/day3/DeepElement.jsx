// import React, { useEffect, useRef } from 'react'

// const DeepElement = () => {
//     const paraRef=useRef(null);
// useEffect(()=>{
// console.log(paraRef);
// console.log(paraRef.current);
// },[])
//   return (
//     <div>
//       <p ref={paraRef}>this is deeply go inside in element</p>
//     </div>
//   )
// }

// export default DeepElement;








import React, { useRef, useEffect } from "react";

const BoxInfo = () => {
  const boxRef = useRef(null);

  useEffect(() => {
    const el = boxRef.current;
    console.dir(el)

    console.log("offsetHeight:", el.offsetHeight);
    console.log("offsetWidth:", el.offsetWidth);

    console.log("clientHeight:", el.clientHeight);
    console.log("clientWidth:", el.clientWidth);

    console.log("scrollHeight:", el.scrollHeight);
    console.log("scrollWidth:", el.scrollWidth);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <div
        ref={boxRef}
        style={{
          height: "150px",
          width: "250px",
          padding: "20px",
          border: "5px solid black",
          overflow: "auto",
          background: "lightblue",
        }}
      >
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>
    </div>
  );
};

export default BoxInfo;
