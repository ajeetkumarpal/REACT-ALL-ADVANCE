import React, { useState, useEffect, useRef } from "react";
//1.8.10 version of react-window
/**
 * SIMPLE VERSION - Normal Scroll (No Virtualization)
 * बिना react-window, बिना API - सीधा और सरल
 * 
 * FLOW EXPLANATION:
 * 1. पहले 20 items load होते हैं (useEffect एक बार चलता है)
 * 2. User scroll करता है नीचे की तरफ
 * 3. जब scroll नीचे से 200px बचता है, तो loadMoreItems() call होता है
 * 4. नए items पुराने items में add हो जाते हैं
 * 5. Screen rerender होती है और नए items दिखने लगते हैं
 * 6. यह process तब तक चलता है जब तक सारे items load नहीं हो जाते
 */
export default function ReactWindow() {
  
  // ========== SIMPLE STATES ==========
  const [items, setItems] = useState([]);        // सारे items की list
  const [currentCount, setCurrentCount] = useState(1);  // अगला item number
  const [hasMore, setHasMore] = useState(true);  // और items हैं?
  const [loading, setLoading] = useState(false); // loading चल रहा है?
  
  // ========== SIMPLE REFS ==========
  const loaderRef = useRef(null);     // Loader element का reference
  const firstTime = useRef(true);     // पहली बार track करने के लिए
  
  // ========== 1. LOAD MORE ITEMS - नए items generate करो ==========
  async function loadMoreItems() {
    if (loading || !hasMore) return;  // अगर loading या खत्म हो गया तो रुको
    
    setLoading(true);
    
    // थोड़ा delay (real API जैसा feel देने के लिए)
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // नए items generate करो (20 items एक बार में)
    const newItems = [];
    for (let i = 0; i < 20 && currentCount <= 100; i++) {
      newItems.push({
        id: currentCount + i,
        number: currentCount + i,
        title: `Item ${currentCount + i}`,
        description: `This is description for item number ${currentCount + i}`
      });
    }
    
    // Update items
    setItems([...items, ...newItems]);
    
    // Update counter
    const nextCount = currentCount + 20;
    setCurrentCount(nextCount);
    
    // Check if more items are available (total 100 items max)
    if (nextCount > 100) {
      setHasMore(false);
    }
    
    setLoading(false);
  }
  
  // ========== 2. पहली बार load (Initial Load) ==========
  useEffect(() => {
    if (firstTime.current) {
      firstTime.current = false;
      loadMoreItems();  // पहले 20 items load करो
    }
  }, []); // खाली array = सिर्फ एक बार चलेगा
  
  // ========== 3. SCROLL HANDLER - Infinite scroll logic ==========
  useEffect(() => {
    // अगर और items नहीं हैं तो observer को हटा दो
    if (!hasMore) return;
    
    // Observer callback - जब loader element दिखे तो loadMoreItems call करो
    const observerCallback = (entries) => {
      const target = entries[0];
      if (target.isIntersecting && !loading) {
        loadMoreItems();  // Load next batch
      }
    };
    
    // IntersectionObserver बनाओ (modern scroll detection)
    const observer = new IntersectionObserver(observerCallback, {
      root: null,        // viewport
      threshold: 0.1,    // 10% visible होने पर trigger
      rootMargin: "200px" // 200px पहले ही trigger कर दो
    });
    
    // Observe the loader element
    const currentLoader = loaderRef.current;
    if (currentLoader) {
      observer.observe(currentLoader);
    }
    
    // Cleanup
    return () => {
      if (currentLoader) {
        observer.unobserve(currentLoader);
      }
    };
  }, [items, loading, hasMore]); // जब items change हों, loading change हो, या hasMore change हो तो re-run
  
  // ========== 4. RENDER ITEMS - Simple list rendering ==========
  return (
    <div style={{ padding: "20px", fontFamily: "Arial", maxWidth: "800px", margin: "auto" }}>
      
      {/* Header - Simple Info */}
      <div style={{ 
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", 
        color: "white", 
        padding: "20px", 
        borderRadius: "10px", 
        marginBottom: "20px", 
        textAlign: "center",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
      }}>
        <h2>📝 Simple Infinite Scroll</h2>
        <p style={{ fontSize: "18px", margin: "10px 0" }}>
          Loaded: {items.length} / 100 items
        </p>
        {loading && <span style={{ color: "#ffd700" }}>⏳ Loading more...</span>}
        {!hasMore && <span style={{ color: "#90ee90" }}>✅ All items loaded!</span>}
      </div>
      
      {/* Items List - Simple div based rendering */}
      <div style={{ 
        background: "white", 
        borderRadius: "10px", 
        overflow: "hidden",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
      }}>
        {items.map((item, index) => (
          <div 
            key={item.id}
            style={{
              padding: "15px",
              borderBottom: "1px solid #eee",
              background: index % 2 === 0 ? "white" : "#f9f9f9",
              transition: "all 0.3s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#f0f0f0";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = index % 2 === 0 ? "white" : "#f9f9f9";
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <strong style={{ fontSize: "16px", color: "#333" }}>
                  #{item.number} - {item.title}
                </strong>
                <div style={{ fontSize: "12px", color: "#666", marginTop: "5px" }}>
                  {item.description}
                </div>
              </div>
              <div style={{
                background: "#667eea",
                color: "white",
                padding: "4px 12px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "bold"
              }}>
                ID: {item.id}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Loader Element - जहाँ से infinite scroll trigger होगा */}
      {hasMore && (
        <div 
          ref={loaderRef}
          style={{ 
            textAlign: "center", 
            marginTop: "20px", 
            padding: "20px",
            color: "#667eea",
            fontWeight: "bold"
          }}
        >
          {loading ? (
            <div>⏳ Loading more items...</div>
          ) : (
            <div>📜 Scroll down for more...</div>
          )}
        </div>
      )}
      
      {/* Complete Message */}
      {!hasMore && items.length === 100 && (
        <div style={{ 
          textAlign: "center", 
          marginTop: "20px", 
          padding: "15px",
          background: "#e8f5e9",
          borderRadius: "8px",
          color: "#2e7d32"
        }}>
          🎉 Congratulations! You've seen all 100 items! 🎉
        </div>
      )}
      
      {/* Instructions Box */}
      <div style={{
        marginTop: "20px",
        padding: "15px",
        background: "#f0f4ff",
        borderRadius: "8px",
        borderLeft: "4px solid #667eea"
      }}>
        <h4 style={{ margin: "0 0 10px 0", color: "#667eea" }}>📖 How this works:</h4>
        <ol style={{ margin: 0, paddingLeft: "20px", fontSize: "13px", color: "#555" }}>
          <li><strong>Initial Load:</strong> First 20 items load automatically when page opens</li>
          <li><strong>Scroll Detection:</strong> IntersectionObserver watches the loader element at bottom</li>
          <li><strong>Auto Trigger:</strong> When loader comes 200px near viewport, it loads next 20 items</li>
          <li><strong>State Update:</strong> New items are added to existing items array</li>
          <li><strong>Continue:</strong> Process repeats until all 100 items are loaded</li>
          <li><strong>Cleanup:</strong> Loader disappears when no more items to load</li>
        </ol>
      </div>
    </div>
  );
}




























// import React, { useState, useEffect, useRef } from "react";

// /**
//  * GRID VERSION - Responsive Grid Layout with Infinite Scroll
//  * Flexbox Grid System - ज्यादा items एक साथ दिखेंगे
//  * 
//  * FLOW EXPLANATION:
//  * 1. पहले 20 items load होते हैं (Grid में दिखते हैं)
//  * 2. User scroll करता है नीचे
//  * 3. Bottom loader दिखता है तो और items load होते हैं
//  * 4. Items Grid में add होते रहते हैं
//  * 5. Responsive - अलग-अलग screen sizes पर अलग columns
//  */

// export default function ReactWindow() {
  
//   // ========== STATES ==========
//   const [items, setItems] = useState([]);        
//   const [currentCount, setCurrentCount] = useState(1);  
//   const [hasMore, setHasMore] = useState(true);  
//   const [loading, setLoading] = useState(false); 
  
//   // ========== REFS ==========
//   const loaderRef = useRef(null);     
//   const firstTime = useRef(true);     
  
//   // ========== LOAD MORE ITEMS ==========
//   async function loadMoreItems() {
//     if (loading || !hasMore) return;  
    
//     setLoading(true);
    
//     // थोड़ा delay (real API जैसा feel)
//     await new Promise(resolve => setTimeout(resolve, 500));
    
//     // नए items generate करो (20 items एक बार में)
//     const newItems = [];
//     for (let i = 0; i < 20 && currentCount <= 100; i++) {
//       newItems.push({
//         id: currentCount + i,
//         number: currentCount + i,
//         title: `Item ${currentCount + i}`,
//         description: `This is description for item number ${currentCount + i}`,
//         // Grid के लिए extra fields
//         category: ["Electronics", "Fashion", "Books", "Sports"][Math.floor(Math.random() * 4)],
//         price: Math.floor(Math.random() * 1000) + 100
//       });
//     }
    
//     setItems([...items, ...newItems]);
    
//     const nextCount = currentCount + 20;
//     setCurrentCount(nextCount);
    
//     if (nextCount > 100) {
//       setHasMore(false);
//     }
    
//     setLoading(false);
//   }
  
//   // ========== INITIAL LOAD ==========
//   useEffect(() => {
//     if (firstTime.current) {
//       firstTime.current = false;
//       loadMoreItems();
//     }
//   }, []);
  
//   // ========== INFINITE SCROLL OBSERVER ==========
//   useEffect(() => {
//     if (!hasMore) return;
    
//     const observerCallback = (entries) => {
//       const target = entries[0];
//       if (target.isIntersecting && !loading) {
//         loadMoreItems();
//       }
//     };
    
//     const observer = new IntersectionObserver(observerCallback, {
//       root: null,
//       threshold: 0.1,
//       rootMargin: "200px"
//     });
    
//     const currentLoader = loaderRef.current;
//     if (currentLoader) {
//       observer.observe(currentLoader);
//     }
    
//     return () => {
//       if (currentLoader) {
//         observer.unobserve(currentLoader);
//       }
//     };
//   }, [items, loading, hasMore]);
  
//   // ========== RENDER GRID ITEMS ==========
//   return (
//     <div style={{ 
//       padding: "20px", 
//       fontFamily: "Arial, sans-serif", 
//       background: "#f5f5f5",
//       minHeight: "100vh"
//     }}>
      
//       {/* HEADER */}
//       <div style={{ 
//         background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", 
//         color: "white", 
//         padding: "20px", 
//         borderRadius: "15px", 
//         marginBottom: "30px", 
//         textAlign: "center",
//         boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
//       }}>
//         <h2 style={{ margin: 0 }}>🎨 Responsive Grid Layout</h2>
//         <p style={{ fontSize: "16px", margin: "10px 0 0 0" }}>
//           Loaded: {items.length} / 100 items | {loading && "Loading..."}
//           {!hasMore && " ✅ Complete!"}
//         </p>
//       </div>
      
//       {/* GRID CONTAINER - Flexbox Grid System */}
//       <div style={{
//         display: "flex",
//         flexWrap: "wrap",
//         gap: "20px",
//         justifyContent: "center",
//         marginBottom: "30px"
//       }}>
//         {items.map((item) => (
//           <div 
//             key={item.id}
//             style={{
//               // Responsive Card - Different sizes for different screens
//               flex: "1 1 280px",  // Grow, Shrink, Basis
//               maxWidth: "350px",
//               minWidth: "250px",
//               background: "white",
//               borderRadius: "12px",
//               overflow: "hidden",
//               boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//               cursor: "pointer"
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = "translateY(-5px)";
//               e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "translateY(0)";
//               e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
//             }}
//           >
//             {/* Card Header with Gradient */}
//             <div style={{
//               background: `linear-gradient(135deg, ${getRandomColor()} 0%, ${getRandomColor()} 100%)`,
//               padding: "20px",
//               textAlign: "center",
//               color: "white"
//             }}>
//               <div style={{
//                 fontSize: "24px",
//                 fontWeight: "bold",
//                 background: "rgba(255,255,255,0.2)",
//                 display: "inline-block",
//                 padding: "5px 15px",
//                 borderRadius: "20px"
//               }}>
//                 #{item.number}
//               </div>
//             </div>
            
//             {/* Card Body */}
//             <div style={{ padding: "15px" }}>
//               <h3 style={{ margin: "0 0 10px 0", color: "#333", fontSize: "18px" }}>
//                 {item.title}
//               </h3>
              
//               <p style={{ fontSize: "13px", color: "#666", margin: "0 0 10px 0" }}>
//                 {item.description}
//               </p>
              
//               {/* Tags / Badges */}
//               <div style={{ display: "flex", gap: "8px", marginBottom: "10px", flexWrap: "wrap" }}>
//                 <span style={{
//                   background: "#e0e7ff",
//                   color: "#4f46e5",
//                   padding: "4px 10px",
//                   borderRadius: "12px",
//                   fontSize: "11px",
//                   fontWeight: "bold"
//                 }}>
//                   📁 {item.category}
//                 </span>
                
//                 <span style={{
//                   background: "#dcfce7",
//                   color: "#16a34a",
//                   padding: "4px 10px",
//                   borderRadius: "12px",
//                   fontSize: "11px",
//                   fontWeight: "bold"
//                 }}>
//                   💰 ₹{item.price}
//                 </span>
//               </div>
              
//               {/* Action Button */}
//               <button style={{
//                 width: "100%",
//                 padding: "8px",
//                 background: "#667eea",
//                 color: "white",
//                 border: "none",
//                 borderRadius: "6px",
//                 cursor: "pointer",
//                 fontSize: "12px",
//                 fontWeight: "bold",
//                 transition: "background 0.3s ease"
//               }}
//               onMouseEnter={(e) => e.currentTarget.style.background = "#5a67d8"}
//               onMouseLeave={(e) => e.currentTarget.style.background = "#667eea"}
//               >
//                 View Details →
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
      
//       {/* LOADER ELEMENT */}
//       {hasMore && (
//         <div 
//           ref={loaderRef}
//           style={{ 
//             textAlign: "center", 
//             padding: "30px",
//             background: "white",
//             borderRadius: "12px",
//             marginTop: "20px",
//             boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
//           }}
//         >
//           {loading ? (
//             <div>
//               <div style={{
//                 width: "40px",
//                 height: "40px",
//                 margin: "0 auto 10px",
//                 border: "4px solid #f3f3f3",
//                 borderTop: "4px solid #667eea",
//                 borderRadius: "50%",
//                 animation: "spin 1s linear infinite"
//               }}></div>
//               <style>{`
//                 @keyframes spin {
//                   0% { transform: rotate(0deg); }
//                   100% { transform: rotate(360deg); }
//                 }
//               `}</style>
//               <p style={{ color: "#667eea", fontWeight: "bold" }}>Loading more items...</p>
//             </div>
//           ) : (
//             <p style={{ color: "#667eea", fontWeight: "bold" }}>📜 Scroll down to load more...</p>
//           )}
//         </div>
//       )}
      
//       {/* COMPLETE MESSAGE */}
//       {!hasMore && items.length === 100 && (
//         <div style={{ 
//           textAlign: "center", 
//           padding: "20px",
//           background: "#dcfce7",
//           borderRadius: "12px",
//           color: "#166534",
//           fontWeight: "bold"
//         }}>
//           🎉 You've seen all 100 items! 🎉
//         </div>
//       )}
      
//       {/* LEGEND / INFO */}
//       <div style={{
//         marginTop: "30px",
//         padding: "20px",
//         background: "white",
//         borderRadius: "12px",
//         boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
//       }}>
//         <h4 style={{ margin: "0 0 15px 0", color: "#667eea" }}>📐 Grid System Features:</h4>
//         <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", fontSize: "14px" }}>
//           <div style={{ flex: 1, minWidth: "200px" }}>
//             <strong>🖥️ Desktop (1200px+):</strong> 3-4 columns
//           </div>
//           <div style={{ flex: 1, minWidth: "200px" }}>
//             <strong>💻 Tablet (768px-1200px):</strong> 2-3 columns
//           </div>
//           <div style={{ flex: 1, minWidth: "200px" }}>
//             <strong>📱 Mobile (below 768px):</strong> 1 column
//           </div>
//         </div>
//         <hr style={{ margin: "15px 0" }} />
//         <div style={{ fontSize: "13px", color: "#666" }}>
//           <strong>🎨 Features:</strong> Hover effects • Responsive design • Infinite scroll • Beautiful cards • Categories • Pricing
//         </div>
//       </div>
//     </div>
//   );
// }

// // Helper function for random colors
// function getRandomColor() {
//   const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b', '#fa709a', '#fee140', '#30cfd0'];
//   return colors[Math.floor(Math.random() * colors.length)];
// }





















// import React, { useState, useEffect, useRef } from "react";

// /**
//  * FLEXBOX WITH WRAP - Multiple items per row (3-4 items)
//  * यह FLEXBOX है, GRID नहीं
//  * एक row में 3-4 items होंगे wrap के through
//  */

// export default function ReactWindow() {
  
//   // ========== STATES ==========
//   const [items, setItems] = useState([]);        
//   const [currentCount, setCurrentCount] = useState(1);  
//   const [hasMore, setHasMore] = useState(true);  
//   const [loading, setLoading] = useState(false); 
  
//   // ========== REFS ==========
//   const loaderRef = useRef(null);     
//   const firstTime = useRef(true);     
  
//   // ========== LOAD MORE ITEMS ==========
//   async function loadMoreItems() {
//     if (loading || !hasMore) return;  
    
//     setLoading(true);
    
//     await new Promise(resolve => setTimeout(resolve, 500));
    
//     const newItems = [];
//     for (let i = 0; i < 20 && currentCount <= 100; i++) {
//       newItems.push({
//         id: currentCount + i,
//         number: currentCount + i,
//         title: `Item ${currentCount + i}`,
//         description: `Description for item ${currentCount + i}`,
//         price: Math.floor(Math.random() * 1000) + 100,
//       });
//     }
    
//     setItems([...items, ...newItems]);
    
//     const nextCount = currentCount + 20;
//     setCurrentCount(nextCount);
    
//     if (nextCount > 100) {
//       setHasMore(false);
//     }
    
//     setLoading(false);
//   }
  
//   // ========== INITIAL LOAD ==========
//   useEffect(() => {
//     if (firstTime.current) {
//       firstTime.current = false;
//       loadMoreItems();
//     }
//   }, []);
  
//   // ========== INFINITE SCROLL ==========
//   useEffect(() => {
//     if (!hasMore) return;
    
//     const observerCallback = (entries) => {
//       const target = entries[0];
//       if (target.isIntersecting && !loading) {
//         loadMoreItems();
//       }
//     };
    
//     const observer = new IntersectionObserver(observerCallback, {
//       root: null,
//       threshold: 0.1,
//       rootMargin: "200px"
//     });
    
//     const currentLoader = loaderRef.current;
//     if (currentLoader) {
//       observer.observe(currentLoader);
//     }
    
//     return () => {
//       if (currentLoader) {
//         observer.unobserve(currentLoader);
//       }
//     };
//   }, [items, loading, hasMore]);
  
//   // ========== RENDER ==========
//   return (
//     <div style={{ 
//       padding: "20px", 
//       fontFamily: "Arial, sans-serif", 
//       background: "#f5f5f5",
//       minHeight: "100vh"
//     }}>
      
//       {/* HEADER */}
//       <div style={{ 
//         background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", 
//         color: "white", 
//         padding: "20px", 
//         borderRadius: "10px", 
//         marginBottom: "20px", 
//         textAlign: "center"
//       }}>
//         <h2 style={{ margin: 0 }}>🎨 Flexbox with Wrap - Multiple Items Per Row</h2>
//         <p style={{ fontSize: "14px", margin: "10px 0 0 0" }}>
//           Loaded: {items.length} / 100 items | {loading && "Loading..."}
//           {!hasMore && " ✅ Complete!"}
//         </p>
//       </div>
      
//       {/* FLEXBOX CONTAINER - Multiple items per row using flex-wrap */}
//       <div style={{
//         display: "flex",
//         flexWrap: "wrap",        // 🔑 KEY: Ye items ko next row me wrap karta hai
//         gap: "20px",             // Items ke beech gap
//         justifyContent: "flex-start",  // Left se start
//         marginBottom: "20px"
//       }}>
//         {items.map((item) => (
//           <div 
//             key={item.id}
//             style={{
//               width: "calc(25% - 20px)",  // 🔑 4 items per row (desktop)
//               minWidth: "200px",           // Minimum width
//               background: "white",
//               borderRadius: "8px",
//               padding: "15px",
//               boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
//               transition: "transform 0.3s ease",
//               cursor: "pointer",
//               boxSizing: "border-box"
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = "translateY(-5px)";
//               e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.15)";
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "translateY(0)";
//               e.currentTarget.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
//             }}
//           >
//             {/* Item Number */}
//             <div style={{
//               background: "#667eea",
//               color: "white",
//               padding: "5px 10px",
//               borderRadius: "5px",
//               display: "inline-block",
//               fontSize: "12px",
//               marginBottom: "10px"
//             }}>
//               #{item.number}
//             </div>
            
//             {/* Title */}
//             <h3 style={{ 
//               margin: "10px 0", 
//               fontSize: "16px",
//               color: "#333"
//             }}>
//               {item.title}
//             </h3>
            
//             {/* Description */}
//             <p style={{ 
//               fontSize: "12px", 
//               color: "#666", 
//               margin: "0 0 10px 0",
//               lineHeight: "1.4"
//             }}>
//               {item.description}
//             </p>
            
//             {/* Price */}
//             <div style={{
//               background: "#e0e7ff",
//               color: "#4f46e5",
//               padding: "5px 10px",
//               borderRadius: "5px",
//               fontSize: "14px",
//               fontWeight: "bold",
//               display: "inline-block"
//             }}>
//               ₹{item.price}
//             </div>
//           </div>
//         ))}
//       </div>
      
//       {/* LOADER */}
//       {hasMore && (
//         <div 
//           ref={loaderRef}
//           style={{ 
//             textAlign: "center", 
//             padding: "20px",
//             background: "white",
//             borderRadius: "8px",
//             marginTop: "10px"
//           }}
//         >
//           {loading ? "⏳ Loading..." : "📜 Scroll down for more"}
//         </div>
//       )}
      
//       {/* COMPLETE */}
//       {!hasMore && items.length === 100 && (
//         <div style={{ 
//           textAlign: "center", 
//           padding: "15px",
//           background: "#d4edda",
//           borderRadius: "8px",
//           color: "#155724"
//         }}>
//           🎉 All 100 items loaded! 🎉
//         </div>
//       )}
      
//       {/* EXPLANATION */}
//       <div style={{
//         marginTop: "20px",
//         padding: "15px",
//         background: "white",
//         borderRadius: "8px",
//         fontSize: "13px",
//         color: "#666"
//       }}>
//         <strong>📌 यह FLEXBOX है, GRID नहीं:</strong><br/>
//         • <code>display: "flex"</code> - Flex container<br/>
//         • <code>flexWrap: "wrap"</code> - Items को next row में ले जाता है<br/>
//         • <code>width: "calc(25% - 20px)"</code> - 4 items per row (desktop)<br/>
//         • Media queries se responsive columns
//       </div>
//     </div>
//   );
// }

// // Add this CSS for responsive behavior
// const styles = `
//   @media (max-width: 768px) {
//     .flex-item {
//       width: calc(50% - 20px) !important;  /* 2 items per row on mobile */
//     }
//   }
  
//   @media (max-width: 480px) {
//     .flex-item {
//       width: calc(100% - 20px) !important;  /* 1 item per row on small mobile */
//     }
//   }
// `;

// // Add style tag to document
// if (typeof document !== 'undefined') {
//   const styleSheet = document.createElement("style");
//   styleSheet.textContent = styles;
//   document.head.appendChild(styleSheet);
// }