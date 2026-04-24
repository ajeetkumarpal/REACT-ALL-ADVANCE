import React from 'react'
import {useState} from "react";
const Child = ({nameValue}) => {
    const [name,setName]=useState("");

    const sendName=()=>{
     nameValue(name)
    }

  return (
    <div>
      <input placeholder='name' value={name} onChange={(e)=>setName(e.target.value)}/>
      <button onClick={()=>sendName()} >Send</button>
    </div>
  )
}

export default Child
