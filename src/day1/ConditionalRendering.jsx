import React, { useState } from 'react';

const ConditionalRendering = () => {
    const [name,setName]=useState("");
    const [age,setAge]=useState(12);
    const [isInidan,setIsIndian]=useState(false);
    const [value,setValue]=useState(1000);
    if(!name){
      //e show nano sec se kam ke liye display hoga but hoga jarur dikehga nahi console se check kar skate hai yadi dekhan hai to retun me kare only return me ka hi diekehge
     return(
          <>
         <div>UI empty because of name is empty</div>
        <button onClick={()=>{setName("ajeet");setValue(null);setAge(null);setIsIndian(true);}}>UI Show</button>
       </>
     )
       
    }
  return (
  <div>
     {!age &&  <div>
  <h1>heading1</h1>
  <p>Line 1: The quick brown fox jumps over the lazy dog while the sun sets behind the mountains, casting long shadows across the valley.

Line 2: Technology evolves rapidly in today's world, transforming how we communicate, work, and interact with our environment every single day.

Line 3: She walked through the bustling market streets, smelling fresh bread, hearing vendors shout, and feeling the energy of city life.

Line 4: Learning to code opens countless opportunities for creativity, problem-solving, and building amazing things that can help millions.

Line 5: The rain gently tapped on the window pane as she sat reading her favorite book, wrapped in a warm blanket with coffee. </p>
      
    </div>}
      {isInidan ? <div>
  <h1>heading2</h1>
  <p>Line 1: The quick brown fox jumps over the lazy dog while the sun sets behind the mountains, casting long shadows across the valley.

Line 2: Technology evolves rapidly in today's world, transforming how we communicate, work, and interact with our environment every single day.

Line 3: She walked through the bustling market streets, smelling fresh bread, hearing vendors shout, and feeling the energy of city life.

Line 4: Learning to code opens countless opportunities for creativity, problem-solving, and building amazing things that can help millions.

Line 5: The rain gently tapped on the window pane as she sat reading her favorite book, wrapped in a warm blanket with coffee. </p>
      
    </div>:<div>not showing due to child</div>}

   { (value) ?? <div>
  <h1>heading3</h1>
  <p>Line 1: The quick brown fox jumps over the lazy dog while the sun sets behind the mountains, casting long shadows across the valley.

Line 2: Technology evolves rapidly in today's world, transforming how we communicate, work, and interact with our environment every single day.

Line 3: She walked through the bustling market streets, smelling fresh bread, hearing vendors shout, and feeling the energy of city life.

Line 4: Learning to code opens countless opportunities for creativity, problem-solving, and building amazing things that can help millions.

Line 5: The rain gently tapped on the window pane as she sat reading her favorite book, wrapped in a warm blanket with coffee. </p>
      
    </div>}
  </div>
  );
}

export default ConditionalRendering;
