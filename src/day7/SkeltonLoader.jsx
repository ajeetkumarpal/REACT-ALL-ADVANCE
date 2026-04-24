// SkeltonLoader.jsx
import React from "react";

import ShimmerWrapper from "./ShimmerWrapper";

const SkeltonLoader = () => {
  return (
    <div className="px-12 w-full flex flex-col gap-2">
      
      {/* Header - Ab har jagah Shimmer component */}
      <div className="flex flex-row px-3 gap-2">
        <ShimmerWrapper className="h-28 w-28 rounded-lg" />
        <ShimmerWrapper className="w-full rounded-lg" />
      </div>
      
      <ShimmerWrapper className="h-10 rounded-lg mx-4" />
      
      <div className="flex justify-center items-center gap-5 px-4">
        <ShimmerWrapper color="brown" className="w-[48vw] h-20 rounded-lg" />
        <ShimmerWrapper className="w-[48vw] h-20 rounded-lg" />
      </div>
      
      <ShimmerWrapper className="h-10 rounded-lg mx-4" />
      <ShimmerWrapper className="h-10 rounded-lg mx-4" />
      
      <div className="flex flex-col gap-3 px-4">
        {[...Array(7)].map((_, i) => (
          <ShimmerWrapper key={i} className="h-12 rounded-lg" />
        ))}
      </div>
      
      <div className="grid grid-cols-3 gap-4 px-2">
        {[...Array(6)].map((_, i) => (
          <ShimmerWrapper key={i} className="h-12 rounded-lg" />
        ))}
      </div>
      
    </div>
  );
};

export default SkeltonLoader;

/*
import React from "react";

const SkeltonLoader = () => {
  return (
    <div className="px-12  w-full flex flex-col gap-2">
      <div className="flex flex-row px-3 gap-2">
        <div className="h-28 w-28 bg-amber-950"></div>
        <div className="bg-gray-200 w-full">hello jee</div>
      </div>
      <p className="bg-slate-300 px-4">i am a good boy</p>
      <div className="flex justify-center items-center gap-5 px-4">
        <div className="w-[48vw] h-20 bg-blue-300">okkay</div>
        <div className="w-[48vw] h-20 bg-blue-300">okkay</div>
      </div>
      <p className="bg-amber-200 my-1 px-3"> i am a bad boy</p>
      <p className="bg-amber-200 my-1 px-3"> i am a bad girl</p>
      <div className="flex flex-col gap-3 px-4">
        <p className="bg-green-400">she is bad girl</p>
        <p className="bg-green-400">she is bad girl</p>
        <p className="bg-green-400">she is bad girl</p>
        <p className="bg-green-400">she is bad girl</p>
        <p className="bg-green-400">she is bad girl</p>
        <p className="bg-green-400">she is bad girl</p>
        <p className="bg-green-400">she is bad girl</p>
      </div>
      <div className="grid grid-cols-3  gap-4 px-2">
        <div className="bg-orange-300 h-12">hello guys</div>
        <div className="bg-orange-300 h-12">hello guys</div>
        <div className="bg-orange-300 h-12">hello guys</div>
        <div className="bg-orange-300 h-12">hello guys</div>
        <div className="bg-orange-300 h-12">hello guys</div>
        <div className="bg-orange-300 h-12">hello guys</div>
      </div>
    </div>
  );
};

export default SkeltonLoader;
*/
