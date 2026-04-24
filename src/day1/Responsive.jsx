/*
responsive ke liye->>
flex or grid use karo 
flex ke liye flex-wrap and gap use karo
grid ke liye grid-template-column me repeat autofit,minmax(250px,1fr) use karo display;grid ke sath
table ke liye -> collapse-border:collapse table tag me and overflow-x use karo parent me,
side bar hai to minwidth set karo and flex jisse min set ho jaye and bada fexible rahe
text me no-wrap set bhi kar skate ho and eske liye clamp use karo jo min,preferred and max parameter leta hai 
clamp ->font ke liye,margin,padding,gap ke liye use kar sakte ho
width ke liye max(300px,50percent)
text ke liye overflow: "hidden", and textOverflow: "ellipsis"
image ke liye -->max-width: "100%",height: "auto",display: "block", objectFit: "cover"  // Ya contain,aspect-ratio: "4 / 3",
.container ke liye--> {max-width: "1200px", margin: "0 auto",




responsive ke liye ->>
flex aur grid use karo;
flex ke liye flex-wrap: wrap; gap: 10px; use karo;
grid ke liye display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
table ke liye -> border-collapse: collapse; (table tag me) aur overflow-x: auto; (parent me);
sidebar hai to min-width: 200px; set karo aur flex use karo jisse minimum set ho jaye aur flexible rahe;
text me white-space: nowrap; set kar sakte ho aur clamp(min, preferred, max) use karo;
clamp -> font-size, margin, padding, gap ke liye use hota hai;
width ke liye width: max(300px, 50%);
text ke liye overflow: hidden; text-overflow: ellipsis;
image ke liye -> max-width: 100%; height: auto; display: block; object-fit: cover; aspect-ratio: 4 / 3;
.container ke liye -> max-width: 1200px; margin: 0 auto;

*/
function Responsive() {
  return (
    <div style={{ fontFamily: "Arial", background: "#f5f5f5" }}>

      {/* HEADER */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",        // ← ADD THIS
          gap: "10px",             // ← FIXED: "10" se "10px"
          justifyContent: "space-between",
          background: "#333",
          color: "white",
          padding: "15px",
        }}
      >
        <h2>My App</h2>
        <div style={{ display: "flex", gap: "10px" }}>  {/* ← ADDED flex */}
          <button>Login</button>   {/* ← REMOVED marginRight */}
          <button>Signup</button>
        </div>
      </div>

      {/* DASHBOARD SECTION */}
      <h3 style={{ padding: "10px" }}>Dashboard</h3>

      {/* MAIN LAYOUT - Sidebar + Content */}
      <div  style={{ 
        display: "flex", 
        flexWrap: "wrap",    // ← IMPORTANT: wrap for mobile
        gap: "10px", 
        padding: "10px" 
      }}>

        {/* SIDEBAR */}
        <div
          style={{
            flex: "1",              // ← CHANGE: minWidth se flex
            minWidth: "200px",      // ← ADDED: minimum width
            background: "#fff",
            padding: "10px",
            borderRadius: "5px",
          }}
        >
          <p>Home</p>
          <p>Users</p>
          <p>Settings</p>
        </div>

        {/* MAIN CONTENT */}
        <div
          style={{
            flex: "4",              // ← CHANGE: width se flex
            minWidth: "250px",      // ← ADDED: minimum width
          }}
        >
          {/* GRID CARDS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", // ← ADDED THIS
              gap: "10px",
            }}
          >
            <div style={{ background: "#e3f2fd", padding: "15px" }}>Users</div>
            <div style={{ background: "#fce4ec", padding: "15px" }}>Revenue</div>
            <div style={{ background: "#e8f5e9", padding: "15px" }}>Orders</div>
          </div>

          {/* BUTTONS */}
          <div style={{ 
            marginTop: "10px", 
            display: "flex",      // ← ADDED
            flexWrap: "wrap",     // ← ADDED
            gap: "10px"           // ← ADDED
          }}>
            <button>Add</button>
            <button>Delete</button>
            <button>Update</button>
          </div>

          {/* TABLE */}
          <div style={{ 
            marginTop: "20px", 
            background: "#fff", 
            padding: "10px",
            overflowX: "auto"     // ← ADDED: table responsive
          }}>
            <h4>User Table</h4>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ border: "1px solid #ddd", padding: "8px" }}>Name</th>
                  <th style={{ border: "1px solid #ddd", padding: "8px" }}>Email</th>
                  <th style={{ border: "1px solid #ddd", padding: "8px" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>Ajeet</td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>ajeet@gmail.com</td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>Active</td>
                </tr>
                <tr>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>Rahul</td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>rahul@gmail.com</td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>Inactive</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* GRAPH */}
          <div
            style={{
              marginTop: "20px",
              background: "#fff",
              height: "150px",
              padding: "10px",
            }}
          >
            <p>Graph / Chart Area</p>
          </div>
        </div>
      </div>

      {/* SHOP SECTION */}
      <h3 style={{ padding: "10px" }}>Shop Section</h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", // ← FIXED
          gap: "10px",
          padding: "10px",
        }}
      >
        <div style={{ background: "#fff", padding: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          Product 1
          <button>Add</button>
        </div>
        <div style={{ background: "#fff", padding: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          Product 2
          <button>Add</button>
        </div>
        <div style={{ background: "#fff", padding: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          Product 3
          <button>Add</button>
        </div>
      </div>

      {/* PROFILE SECTION */}
      <h3 style={{ padding: "10px" }}>Profile Section</h3>

      <div style={{ 
        display: "flex", 
        flexWrap: "wrap",    // ← ADDED
        gap: "10px", 
        padding: "10px" 
      }}>
        <div
          style={{
            flex: "1",           // ← CHANGE: width se flex
            minWidth: "150px",   // ← ADDED
            background: "#fff",
            padding: "10px",
          }}
        >
          Profile Image
        </div>
        <div
          style={{
            flex: "2",           // ← CHANGE: width se flex
            minWidth: "200px",   // ← ADDED
            background: "#fff",
            padding: "10px",
          }}
        >
          <p>Name: Ajeet</p>
          <p>Email: ajeet@gmail.com</p>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button>Edit</button>
            <button>Save</button>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div
        style={{
          marginTop: "20px",
          background: "#333",
          color: "white",
          textAlign: "center",
          padding: "10px",
        }}
      >
        Footer Section
      </div>
    </div>
  );
}

export default Responsive;