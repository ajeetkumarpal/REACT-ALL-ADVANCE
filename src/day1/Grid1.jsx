//grid ko custisataion banane ke liye simple table ke jasie row span and col span use karna hot aahi ese row-span-1
//ese resposive ke liye tumko sm,lg,md use kare
//time mile to sm,md,lg ke alawa bhi custom bana skate hai ek abr baanna kabhi,
//matlab default tailind css ko kuchh value add kar skate ho try karnra



// import React from "react";
// const Grid1 = () => {
//   return (
//     <div>
//       <div className="grid grid-rows-4 ">
//         <div> element 1</div>
//         <div> element 2</div>
//         <div> element 3</div>
//         <div> element 4</div>
//         <div> element 5</div>
//         <div> element 6</div>
//       </div>
//       <div>
//         <div> element 1</div>
//         <div> element 2</div>
//         <div> element 3</div>
//         <div> element 4</div>
//         <div> element 5</div>
//         <div> element 6</div>
//         <div> element 7</div>
//         <div> element 8</div>
//       </div>
//     </div>
//   );
// };

// export default Grid1;
export default function Grid() {
  return (
    <div className="min-h-screen bg-gray-100 p-[clamp(8px,4vw,32px)]">
      <div className="max-w-6xl mx-auto">
        
        <div className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          gap-[clamp(8px,3vw,24px)]
        ">
          
          {/* Div 1 */}
          <div className="
            bg-blue-500 text-white 
            p-[clamp(12px,4vw,24px)] 
            rounded-[clamp(8px,2vw,16px)] 
            shadow-lg 
            hover:scale-105 
            transition-all 
            duration-300
          ">
            <h3 className="font-bold text-[clamp(16px,5vw,24px)]">Div 1</h3>
            <p className="text-[clamp(12px,3vw,16px)]">Row 1, Column 1</p>
          </div>
          
          {/* Div 2 */}
          <div className="
            bg-blue-600 text-white 
            p-[clamp(12px,4vw,24px)] 
            rounded-[clamp(8px,2vw,16px)] 
            shadow-lg 
            hover:scale-105 
            transition-all 
            duration-300
          ">
            <h3 className="font-bold text-[clamp(16px,5vw,24px)]">Div 2</h3>
            <p className="text-[clamp(12px,3vw,16px)]">Row 1, Column 2</p>
          </div>

          {/* Div 3 - spans 2 rows on desktop */}
          <div className="
            bg-green-500 text-white 
            p-[clamp(12px,4vw,24px)] 
            rounded-[clamp(8px,2vw,16px)] 
            shadow-lg 
            row-span-1 sm:row-span-2
            hover:scale-105 
            transition-all 
            duration-300
          ">
            <h3 className="font-bold text-[clamp(16px,5vw,24px)]">Div 3</h3>
            <p className="text-[clamp(12px,3vw,16px)]">Row 2 & 3, Column 1</p>
            <p className="text-[clamp(10px,2vw,14px)] mt-2 hidden sm:block">
              (Same div spans 2 rows on desktop)
            </p>
          </div>
          
          {/* Div 4 */}
          <div className="
            bg-green-600 text-white 
            p-[clamp(12px,4vw,24px)] 
            rounded-[clamp(8px,2vw,16px)] 
            shadow-lg 
            hover:scale-105 
            transition-all 
            duration-300
          ">
            <h3 className="font-bold text-[clamp(16px,5vw,24px)]">Div 4</h3>
            <p className="text-[clamp(12px,3vw,16px)]">Row 2, Column 2</p>
          </div>

          {/* Div 5 */}
          <div className="
            bg-yellow-600 text-white 
            p-[clamp(12px,4vw,24px)] 
            rounded-[clamp(8px,2vw,16px)] 
            shadow-lg 
            hover:scale-105 
            transition-all 
            duration-300
          ">
            <h3 className="font-bold text-[clamp(16px,5vw,24px)]">Div 5</h3>
            <p className="text-[clamp(12px,3vw,16px)]">Row 3, Column 2</p>
          </div>

          {/* Div 6 - full width */}
          <div className="
            bg-red-500 text-white 
            p-[clamp(12px,4vw,24px)] 
            rounded-[clamp(8px,2vw,16px)] 
            shadow-lg 
            col-span-1 sm:col-span-2
            hover:scale-105 
            transition-all 
            duration-300
          ">
            <h3 className="font-bold text-[clamp(16px,5vw,24px)]">Div 6</h3>
            <p className="text-[clamp(12px,3vw,16px)]">
              Row 4 - Full Width (spans both columns on desktop)
            </p>
          </div>

        </div>
        
      </div>
    </div>
  );
}
