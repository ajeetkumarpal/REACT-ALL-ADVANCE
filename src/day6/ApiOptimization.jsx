/*
API Optimization – Short Notes
🔹 Pagination
// chunk में data
GET /products?limit=20&skip=0
🔹 Infinite Scroll
// scroll → next data load
if (nearBottom) fetchNext();
🔹 Debouncing
// delay के बाद API call
setTimeout(() => api(), 500);
🔹 Throttling
// fixed interval पर call
setInterval(() => api(), 500);
🔹 Caching
// same API reuse
if (cache[url]) return cache[url];
🔹 Lazy Fetch
// जरूरत पर data load
onClick → fetchData();
🔹 Deduplication
// same request multiple बार avoid
// React Query auto handle
🔹 Error + Retry
try { api() } catch { retry() }
🔹 Loading Control
// duplicate call रोको
if (loading) return;
🔹 Parallel Calls
await Promise.all([api1(), api2()]);
🔹 Server-side Filtering
GET /products?category=mobile
🔹 Reduce Payload
GET /products?fields=id,title
🔹 Cancel Request
abortController.abort();
🔹 Rate Limit Awareness
// API limit exceed न हो
💥 Final Line
// minimum calls + minimum data + fast response = optimized API

 */