import React from "react";

const ShimmerWrapper = ({ className = "" }) => {
  return (
    <div>
      <style>
        {`
      @keyframes shimmer-animate {
    0%{
 background-position:-200%  0%;
    }
100%{
background-position:200%  0%;
}
 
}
.shimmer-loader{
    background:linear-gradient(  90deg,
#E5E7EB 0%,
#9CA3AF 50%,
#E5E7EB 100%);
background-size:200% 100%;
animation:shimmer-animate 1.5s infinite;

}

 `}
      </style>
      <div className={`shimmer-loader ${className}`}></div>
    </div>
  );
};

export default ShimmerWrapper;
