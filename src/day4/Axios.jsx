/*
axios se ham get,post,put,patch,delete method call kar skate hai
axios me bahut feature hote hai jo fetch me nahi  milte hai
axios automatic json se convert karke normal obj me dta hai 
axios error handling feature,interceptor ,request tiemout ,status code etc.. deta hai jo fetch nahi dta hai
axios se ya fetch se call ke samy ham base url + endpoint dete hai phir ham post ya update ke smay data dete hai mostly obj me and fir ham obj me header and eske ander application-type dete hai but formData ke case me nahi dete hai kyuki e automatic data detecion se le leta hai type and normal data me bhi applciation type optioanl hai haa jab media send karna hota hai to multi-part ese deta padta hai
 
*/



//----->better notes
/*
Axios vs Fetch Notes

axios se ham GET, POST, PUT, PATCH, DELETE method call kar sakte hai
fetch se bhi same methods call hote hai but syntax thoda alag hota hai

axios me bahut feature hote hai jo fetch me nahi milte:
- axios automatic JSON ko JS object me convert kar deta hai
- better error handling deta hai (status code based)
- interceptors (request/response ko globally handle kar sakte hai)
- request timeout set kar sakte hai

fetch:
- browser ka built-in API hai (install nahi karna padta)
- JSON manually parse karna padta hai -> response.json()
- error handling manually karni padti hai (res.ok check)

---------------------------------------

Request flow:
baseURL + endpoint dete hai

example:
https://api.example.com/users

POST/PUT/PATCH me:
- data bhejte hai (mostly object me)
- headers bhej sakte hai

---------------------------------------

Content-Type:

1. Normal JSON data:
headers me dete hai:
"Content-Type": "application/json"

axios me optional hota hai (wo khud handle kar leta hai)

---------------------------------------

2. FormData (file upload / multipart):

IMPORTANT:
- yahan "Content-Type" manually set nahi karte
- axios/browser automatically "multipart/form-data" set kar deta hai

example:

const formData = new FormData();
formData.append("name", "Ajju");
formData.append("image", file);

// axios
axios.post("/upload", formData);

// fetch
fetch("/upload", {
  method: "POST",
  body: formData
});

---------------------------------------

Summary:
- axios = feature rich
- fetch = simple but manual handling
- FormData me header mat set karo manually
- JSON me "Content-Type": "application/json"
*/