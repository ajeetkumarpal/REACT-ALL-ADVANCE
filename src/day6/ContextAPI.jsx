import React, { useContext } from 'react'
import  ModeContext  from '../contextAPI/contextMode';

const ContextAPI = () => {
    const {darkMode,setDarkMode}=useContext(ModeContext);
    const darkModeHandler=()=>{
        setDarkMode(!darkMode);
    }
    // const obj = undefined;  ---> errro boundry
  return (
    <div>
    {/* <p>name: {obj.name} </p> */}
      <div className='text-center w-96 h-40 bg-amber-600'>Child container</div>
      <button className='py-2 px-4 bg-green-800' onClick={()=>darkModeHandler()}>Darkmode</button>
    </div>
  )
}

export default ContextAPI
