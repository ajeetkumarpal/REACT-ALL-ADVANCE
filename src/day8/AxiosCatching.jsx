/*//------------------------------------------------------------------------------->for axios
import axios from "axios";

let cachedData = null; // simple variable as cache
let cacheTime = null;
const TTL = 60000; // 1 minute-->Time To Live    मतलब: ये data 1 मिनट तक cache में रहेगा।



const fetchUsers = async () => {
  // पहले cache check करो
  if (cachedData && Date.now() - cacheTime < TTL) {      //pahle ka time ayega ex: 120000000 catche time hai but date.now ---->ex: 120030000 e hoga  ===>matlab 1/2 minute
    return cachedData; // cache से दो
  }
  
  // API call करो
  const response = await axios.get("/api/users");
  
  // cache में save करो
  cachedData = response.data;
  cacheTime = Date.now();   //pahle ka time ayega ex: 120000000
  
  return response.data;
};







//---------------------------------------------------------------------------------->fetch
let cacheStore = new Map();  // ← Empty Map (key-value store)

const fetchWithCache = async (url) => {
  const TTL = 60000;        // ← 1 minute
  const now = Date.now();    // ← Current time
  
  // Step 1: Check cache
  if (cacheStore.has(url)) {                    // Kya URL pehle se map me hai?
    const { data, time } = cacheStore.get(url);  // Nikalo data aur time
    if (now - time < TTL) {                     // Kya 1 min bhi nahi hua?
      return data;                               // ✅ Cache se return (No API call)
    }
  }
  
  // Step 2: Cache miss ya expired
  const res = await fetch(url);     // API call
  const data = await res.json();    // JSON me convert
  
  // Step 3: Save in cache
  cacheStore.set(url, { data, time: now });   // Store with timestamp
  
  return data;  // Return fresh data
};






//-------------------------------------------------------------------------------->react query khud manage karta hai
import { useQuery } from "@tanstack/react-query";

const { data } = useQuery({
  queryKey: ["users"],  // cache की key
  queryFn: () => fetch("/api/users").then(res => res.json()),
  staleTime: 60000,  // TTL: 1 मिनट तक fresh मानो
  // staleTime के अंदर कोई API call नहीं होगी
});








//------------------------------------------------------------------------------------------>nomral local storage se
const [data, setData] = useState(null);

useEffect(() => {
  // 1. पहले localStorage से data ढूंढो
  const cached = localStorage.getItem("users");
  
  if (cached) {
    // 2. अगर मिल गया तो वही use करो
    setData(JSON.parse(cached));
    return;
  }
  
  // 3. नहीं मिला तो API call करो (बिना .then के)
  async function fetchData() {
    const res = await fetch("/api/users");
    const newData = await res.json();
    localStorage.setItem("users", JSON.stringify(newData));
    setData(newData);
  }
  
  fetchData();
}, []);
*/