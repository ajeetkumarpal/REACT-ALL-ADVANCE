/*
// Simple retry function
export async function retryRequest(fn, maxRetries = 3, delay = 1000) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      // Last attempt - throw error
      if (i === maxRetries - 1) throw error;
      
      // Sirf network ya 5xx errors par retry
      const shouldRetry = error.code === 'ERR_NETWORK' || 
                          error.code === 'ECONNABORTED' ||
                          error.response?.status >= 500;
      
      if (!shouldRetry) throw error;
      
      // Wait before next retry
      await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
      console.log(`Retrying... Attempt ${i + 2}/${maxRetries}`);
    }
  }
}






// ✅ Custom retry with delay
const report = await retryRequest(() => api.get('/report'), 3, 2000);
*/