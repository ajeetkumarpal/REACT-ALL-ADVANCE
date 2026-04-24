import React, { useRef } from "react";
import { useState } from "react";
const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const passwordRref=useRef("");
  const [err,setErr]=useState({});
  const errorValidation=()=>{
    const error={};
    if(!name.trim()){
        error.name="name is required";
    }else if(name.length<=3){
error.name="minLength is 4 of name";
    }
    if(!email.trim()){
         error.email="email is required";
    }
     if(!passwordRref.current.trim()){
         error.password="password is required";
    }
    return error;
  }
  const submitHandler=(e)=>{
e.preventDefault();
const errorVal=errorValidation();
if(Object.keys(errorVal).length!==0){
    setErr(errorVal);
}else{
    setErr({});
}
  }

  return (
    <form onSubmit={submitHandler} className=" flex text-gray-600  bg-white mx-auto flex-col justify-center border border-gray-300 rounded-md shadow-lg shadow-gray-400 items-center gap-4 flex-wrap lg:max-w-2/5 md:max-w-1/2  max-w-96     p-10">
      <input
        className=" border w-full border-gray-400 py-2 px-6  min-w-40 rounded-md focus:outline-2 focus:outline-amber-400 focus:ring-2 focus:ring-amber-800"
        placeholder="name"
        value={name}
        onChange={(e) => {setName(e.target.value);(e.target.value.length>=4)?setErr(prev=>({...prev,name:""})):""}}
      />
      {err.name && <span>{err.name}</span>}

      <input
        className=" border w-full border-gray-400 py-2 px-6  min-w-40 rounded-md focus:outline-2 focus:outline-amber-400 focus:ring-2 focus:ring-amber-800"
        placeholder="email"
        value={email}
        onChange={(e) => {setEmail(e.target.value);(e.target.value.trim().length!==0)?setErr(prev=>({...prev,email:""})):""}}
      />
       {err.email && <span>{err.email}</span>}
          <input
        className=" border border-gray-400 w-full py-2 px-6  min-w-40 rounded-md focus:outline-2 focus:outline-amber-400 focus:ring-2 focus:ring-amber-800"
        placeholder="password"
        // ref={passwordRref}
        onChange={(e) => {passwordRref.current=e.target.value;(e.target.value.trim().length!==0)?setErr(prev=>({...prev,password:""})):""}}
      />
       {err.password && <span>{err.password}</span>}
      <button className="px-8 py-2 bg-black text-white ">Login</button>
    </form>
  );
};

export default Login;
