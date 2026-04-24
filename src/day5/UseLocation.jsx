/*
📌 useLocation() – React Router Notes (Copy Paste Ready)
🧭 useLocation() kya hota hai?

useLocation() React Router ka hook hai jo current URL ka complete info object return karta hai.



const location = useLocation();
📦 location object kya deta hai?
{
  pathname: "/user",
  search: "?page=2",
  hash: "",
  state: null,
  key: "abc123"
}





📌 useLocation kab use hota hai?
1. 🔍 Query params read karne ke liye
console.log(location.search);

👉 Example:
/products?page=2 → ?page=2

2. 🔁 Route change detect karne ke liye
useEffect(() => {
  console.log("route changed");
}, [location]);
3. 📊 Page tracking / analytics
useEffect(() => {
  console.log("Visited:", location.pathname);
}, [location.pathname]);
4. 🎯 Conditional rendering
if (location.pathname === "/login") {
  return null;
}
5. 🔄 Navigation state pass/read
navigate("/details", { state: { id: 10 } });
const location = useLocation();
console.log(location.state);
6. 📍 Current page detect karna
console.log(location.pathname);
⚡ Important concept





👉 useLocation() = current URL ka live snapshot

🔁 Re-render behavior

Component re-render hota hai jab:

pathname change ho
search/query change ho
hash change ho
🧠 Simple intuition





👉 useLocation = “browser ka GPS tracker”

kaha ho (pathname)
kya filter hai (search)
extra data (state)
🔥 One line definition

👉 useLocation() current URL ko read + track karne ke liye use hota hai aur navigation changes detect karne me help karta hai.
*/