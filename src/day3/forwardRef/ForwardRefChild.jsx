import React ,{ forwardRef } from "react";

const ForwardRefChild=forwardRef((props,ref)=>{
    return(
        <input ref={ref} placeholder="enter input"/>
    )
})
export default ForwardRefChild;



