/*
React Performance – Short Notes
🔹 Unnecessary Re-render
// हर render में child re-render
<Child data={{name: "Ajay"}} /> // ❌ new object each time
🔹 React.memo
// props same रहे तो re-render नहीं
export default React.memo(Child); // ✅
🔹 useCallback
// function same reference रखता है
const fn = useCallback(() => {}, []); // ✅
🔹 useMemo
// heavy calculation cache करता है
const value = useMemo(() => bigCalc(), []); // ✅
🔹 Virtualization
// large list → only visible items render
<List height={500} itemCount={1000} /> // react-window
🔹 Lazy Loading
// component जरूरत पर load
const Page = React.lazy(() => import("./Page"));
🔹 Debounce
// typing के बाद API call
setTimeout(() => api(), 500); // basic debounce
🔹 Throttle
// interval में API call
setInterval(() => api(), 500); // basic throttle
🔹 Key Props
// unique key जरूरी
{list.map(item => <div key={item.id} />)} // ✅
🔹 State Optimization
// extra state avoid करो
const [count, setCount] = useState(0); // minimal state
💥 Final Line
// कम render + कम calculation + कम DOM update = fast React app
*/