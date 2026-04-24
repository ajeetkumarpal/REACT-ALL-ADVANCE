import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { multiply } from '../provider/mathematicalSlice';

const ReduxMultiply = () => {
   const valueOfMultiply= useSelector((state)=>state.multiplicity.value);
  const dispatch= useDispatch();
    const multiplyHandler=()=>{
      dispatch(multiply());
    }
    console.log("value",valueOfMultiply)
  return (
    <div>
    <p>{valueOfMultiply}</p>
      <button className='py-2 px-4 bg-green-800' onClick={multiplyHandler}>multiplyBy5</button> 
    </div>
  );
}

export default ReduxMultiply;
