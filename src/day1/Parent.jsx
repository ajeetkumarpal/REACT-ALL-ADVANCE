import React from "react";
import Child from "./Child";
import {useState} from "react"
/*
child se data parent me transfer ke liye simple me hai first parent me child ko call karna hoga
fir child me props lenge and usme ek fn hoga jo parent me hi define hoga with parameter but props me fn jo lenge usme parameter nahi lenge
child me same name se props lenge and use ek fn me call karenge aur jis fn me call hoga wo fn trigger ke bad call hoga matlab jab send karna hoga tab trigger ho to trigger wala fn me hi props wlaa fn call hoga 
and props wala fn jo child me hai wo parameter lega jisme send karne wala value dal denge
*/
const Parent = () => {
    const [name,setName]=useState("");
  const nameShow = (data) => {
    console.log("data", data);
    setName(data);
  };
  return (
    <div>
  
      <Child nameValue={nameShow} />
        <span>{name}</span>
    </div>
  );
};

export default Parent;
