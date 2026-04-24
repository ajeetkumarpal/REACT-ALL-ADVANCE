import React, { memo, useCallback, useState } from "react";
import SlowComponent from "./SlowComponent";

const MemoComponent = memo(SlowComponent);
function Memo() {
  const [count, setCount] = useState("");
    const [num, setNum] = useState(10);
  
  const memoisedModifiedHAndler = useCallback(() => {
    console.log("count", count);

  }, [count]);
  return (
    <div>
      <button
        className="px-4 py-2 rounded-md bg-blue-400 text-white"
        onClick={() => setCount((prev) => Number(prev) + 1)}
      >
        Inc
      </button>{" "}

      {count}
      <p>hello</p>
      <button  className="px-4 py-2 rounded-md bg-blue-400 text-white" onClick={()=>setNum(pre=>pre+5)}>Save</button>{num}

      <MemoComponent val={3}  fn={memoisedModifiedHAndler} />
    </div>
  );
}

export default Memo;
