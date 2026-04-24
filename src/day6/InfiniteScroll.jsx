import React, { useEffect, useRef, useState, useCallback } from "react"; // useMemo hatao

const TOTAL_PAGES = 5;
const CACHE_KEY = "infinite_scroll_cache";

// fake API function
const fetchData = (page) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Error simulation (10% chance)
      if (Math.random() < 0.1) {
        reject(new Error("API failed!"));
        return;
      }
      
      const newData = Array.from({ length: 10 }, (_, i) => ({
        id: page * 10 + i,
        title: `Item ${page * 10 + i}`,
      }));

      resolve({
        data: newData,
        hasMore: page < TOTAL_PAGES,
        page: page,
      });
    }, 800);
  });
};

 function InfiniteScrollWithOptimisation() {
  // STATES
  const [items, setItems] = useState(() => {
    const cached = sessionStorage.getItem(CACHE_KEY);
    return cached ? JSON.parse(cached) : [];
  });
  
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  // REFS
  const observer = useRef(null);
  const isLoadingRef = useRef(false);

  // 1. CACHE SAVE
  useEffect(() => {
    if (items.length > 0) {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(items));
    }
  }, [items]);

  // 2. LOAD DATA FUNCTION (SAHI VERSION)
  const loadData = useCallback(async (pageToLoad) => {
    // Agar already load ho raha hai toh return
    if (isLoadingRef.current) {
      console.log("Already loading, skipping...");
      return;
    }
    
    isLoadingRef.current = true;
    setLoading(true);
    setError(null);
    
    try {
      const res = await fetchData(pageToLoad);
      
      setItems((prev) => {
        // Check duplicate
        const newItems = [...prev, ...res.data];
        const uniqueItems = newItems.filter((item, index, self) => 
          index === self.findIndex(i => i.id === item.id)
        );
        return uniqueItems;
      });
      
      setHasMore(res.hasMore);
      setRetryCount(0); // Success pe retry count reset
      
    } catch (err) {
      console.error("Error loading data:", err);
      setError(err.message);
      
      // Auto retry logic (max 3)
      if (retryCount < 3) {
        const nextRetryCount = retryCount + 1;
        setRetryCount(nextRetryCount);
        
        const delay = 1000 * nextRetryCount; // 1s, 2s, 3s
        console.log(`Retrying in ${delay}ms (attempt ${nextRetryCount}/3)`);
        
        setTimeout(() => {
          loadData(pageToLoad);
        }, delay);
      }
      
    } finally {
      setLoading(false);
      isLoadingRef.current = false;
    }
  }, [retryCount]); // retryCount dependency sahi hai

  // 3. PAGE CHANGE HANDLER (with debounce)
  useEffect(() => {
    // Agar page1 hai aur items already hain toh skip
    if (page === 1 && items.length > 0) {
      return;
    }
    
    // Debounce: 300ms
    const timer = setTimeout(() => {
      loadData(page);
    }, 300);
    
    return () => clearTimeout(timer);
  }, [page, items.length, loadData]); // saari dependencies

  // 4. INTERSECTION OBSERVER
  const lastItemRef = useCallback(
    (node) => {
      // Agar loading hai ya aur data nahi hai toh observer mat lagao
      if (loading || !hasMore) return;
      
      // Purana observer hatao
      if (observer.current) {
        observer.current.disconnect();
      }
      
      // Naya observer banao
      observer.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && hasMore && !loading) {
            console.log("Last item visible, loading next page...");
            setPage((prev) => prev + 1);
          }
        },
        {
          root: null,
          rootMargin: "100px",
          threshold: 0.1,
        }
      );
      
      // Observe karo
      if (node) {
        observer.current.observe(node);
      }
    },
    [loading, hasMore] // dependencies sahi hain
  );

  // 5. MANUAL RETRY
  const handleRetry = () => {
    setRetryCount(0);
    setError(null);
    loadData(page);
  };

  // 6. CLEAR CACHE
  const handleClearCache = () => {
    sessionStorage.removeItem(CACHE_KEY);
    setItems([]);
    setPage(1);
    setHasMore(true);
    setError(null);
    setRetryCount(0);
    isLoadingRef.current = false;
    
    if (observer.current) {
      observer.current.disconnect();
      observer.current = null;
    }
  };

  // RENDER
  return (
    <div style={{ width: "300px", margin: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
        <h2>Infinite Scroll Demo</h2>
        <button onClick={handleClearCache} style={{ padding: "0 10px" }}>
          Clear Cache
        </button>
      </div>

      {/* Error UI */}
      {error && (
        <div style={{ 
          padding: "10px", 
          background: "#ffebee", 
          color: "#c62828",
          margin: "10px",
          borderRadius: "4px"
        }}>
          <p>Error: {error}</p>
          <button onClick={handleRetry}>Retry</button>
        </div>
      )}

      {/* Items List */}
      <div>
        {items.map((item, index) => {
          const isLastItem = index === items.length - 1;
          
          return (
            <div
              key={item.id}
              ref={isLastItem ? lastItemRef : null}
              style={{
                padding: "10px",
                margin: "10px",
                background: "#f2f2f2",
                borderRadius: "4px",
              }}
            >
              {item.title}
              {isLastItem && loading && <span style={{ marginLeft: "10px" }}>⬇️</span>}
            </div>
          );
        })}
      </div>

      {/* Loading Indicator */}
      {loading && (
        <div style={{ textAlign: "center", padding: "20px" }}>
          <p>Loading more items...</p>
        </div>
      )}

      {/* No More Data */}
      {!hasMore && items.length > 0 && (
        <div style={{ textAlign: "center", padding: "20px" }}>
          <p>✨ You've seen it all! ✨</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && items.length === 0 && !error && (
        <div style={{ textAlign: "center", padding: "20px" }}>
          <p>No items found</p>
        </div>
      )}
    </div>
  );
}
export default InfiniteScrollWithOptimisation;


