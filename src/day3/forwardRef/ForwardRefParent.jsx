import { useEffect, useRef } from "react";
import ForwardRefChild from "./ForwardRefChild";

function ForwardRefParent(){
  const inputRef=useRef(null);
  useEffect(()=>{
inputRef.current.focus();
  },[])
  
  return(
    <div>
    <p>Forward ref input focus </p>
        <ForwardRefChild ref={inputRef}/>
    </div>
  )
}
export default ForwardRefParent;