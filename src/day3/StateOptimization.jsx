import React, { useState } from "react";

function Optimization() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const fullName = firstName + " " + lastName;

  return (
    <div style={{ padding: "20px" }}>
      <h2>With Optimization</h2>
      <p>👉 State optimization ka matlab:</p>

<p>sirf wahi state rakho jo truly needed ho, aur unnecessary re-render aur duplicate data avoid karo</p>

    <label> firstName <input
        placeholder="First Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      /></label>

      <br /><br />

     <label>lastName <input
        placeholder="Last Name"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      /></label>

      <h3>Full Name: {fullName}</h3>
    </div>
  );
}

export default Optimization ;