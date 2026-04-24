import React from 'react'
const slow=(n)=>{
    console.log("Running slow function...");
    let start=Date.now();
    while(Date.now()-start<5000){ 
      console.log(Date.now())
    }
    return n;
}
const SlowComponent = ({val,fn}) => {
  return (
    <div>
      <h1>slow component {slow(val)}</h1>
      <p>{fn()}</p>
      
    </div>
  )
}

export default SlowComponent
