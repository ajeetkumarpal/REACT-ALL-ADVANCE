import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
const Pagination2 = () => {
  const [allData, setAllData] = useState([]);
  const [loading, setIsLoading] = useState(false);
  const [offset,setOffset]=useState(0);
  const [total, setTotal] = useState(0);
    const [err, setErr] = useState(null);
  

    //search param se name and age ka value  -->usesearchparams
    const [searchParam]=useSearchParams();
    console.log("name",searchParam.get("name"),"age",searchParam.get("age"));
  
    //search param se name and age ka value  -->uslsearchparams
    const params=new URLSearchParams(window.location.search);
    console.log("name is",params.get("name"),"age is",params.get("age"));



  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
    
        const limit=20;
        const data = await axios.get(`https://dummyjson.com/products?limit=${limit}&skip=${offset}`);
        setAllData(data.data.products);
        setTotal(data.data.total)
     
      } catch (error) {
        console.error("error in fetching of data", error);
        setErr(error.message)
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [offset]);

  const prevHandler=()=>{
      if (offset === 0) return;
        setOffset(prev=>prev-20);
  }
  const nextHandler=()=>{
      if (offset + 20 >= total) return;
      setOffset(prev=>prev+20);
  }
//   if (loading)
//     return <div className="text-center text-red-400">Loading...</div>;
  if (err)
    return <div className="text-center text-red-500">{err}</div>;


     console.log("allData",allData);
  return <div>
   {allData && allData.map(item=>
   <div key={item.id} className="flex flex-col flex-wrap gap-20">
    <span >{item.title}</span>
   </div>)}

   <div className="flex gap-6">
    <button  className="px-4 py-2 disabled:bg-gray-500 disabled:text-white bg-gray-300" disabled={offset===0}   onClick={()=>prevHandler()}>Prev</button>
{loading?    <div className=" text-center flex justify-center items-center  border border-blue-400 rounded-full animate-spin"><button className="h-6 p-3 w-6"></button></div>:    <button  className="px-4 py-2 disabled:bg-gray-500 disabled:text-white bg-gray-300" disabled={offset+20>=total} onClick={()=>nextHandler()}>Next</button>}
   </div>
  </div>;
};

export default Pagination2;
