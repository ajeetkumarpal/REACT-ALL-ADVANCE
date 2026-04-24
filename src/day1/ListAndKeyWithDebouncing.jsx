import React, { useEffect, useRef, useState } from "react";
//list and key and debouncing
function ListAndKey() {
  const [text, setText] = useState("");
  const [updateText, setUpdateText] = useState("");
  const [updateId, setUpdateId] = useState("");
  const timerRef=useRef(null);

  const [todoList, setTodoList] = useState([
    { id: crypto.randomUUID(), todo: "buy grocery" },
    { id: crypto.randomUUID(), todo: "buy fruites" },
    { id: crypto.randomUUID(), todo: "buy veg" },
    { id: crypto.randomUUID(), todo: "buy game" },
  ]);

  //debouncing
  /*-->retun se clean up
  first ham timer banate hai jo settiemout ka timerid store karta hai clearinterval me use ke liye 
  settimeout me ek time hoga hai jitna sec ke bad run hona hai and uske ander ham console karo or api call karo
  phir jaise hi api call hota hai and to dependency se again useeffect run hota hai jasie hi run hoga return se clearinterval(timer) se timer jo timerid tha remove ho jayega and new timerid banega
  es prakar jab tak ruk nahi jao tab tak settimeout se rok ke rakhta hai

-->useref se 
userref me null store karo
useref.current ko first me hi clearinterval me dal do taki next execution me pahle remove ho current value
phir useref.current me settimeout dalo taki alll time new timerid bane and utna delay tak rok ke rakhe

  */
  useEffect(()=>{
//    let timer;

clearTimeout(timerRef.current)
    timerRef.current=setTimeout(() => {
    console.log(text);
   }, 1000);
// return ()=>clearTimeout(timer);
   
  },[text])

  const addHandler = () => {
    if (text.trim().length === 0) return;
    setTodoList((prev) => [...prev, { id: crypto.randomUUID(), todo: text }]);
    setText("");
  };
  const updateStart = (id) => {
    setUpdateId(id);
    setUpdateText(updateText);
  };
  const saveHandler = () => {
    setTodoList((prev) =>
      prev.map((item) =>
        item.id === updateId ? { ...item, todo: updateText } : item,
      ),
    );
    setUpdateText("");
    setUpdateId("");
  };
  const deleteHandler = (id) => {
    setTodoList((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div>
      <div>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="enter todo"
          className="min-w-24  border border-red-300 mx-3.5 my-1 "
        />
        <button
          className="px-4 py-2 bg-blue-400 text-white rounded-lg border-0"
          onClick={addHandler}
        >
          Add
        </button>
      </div>
      <div className="">
        {todoList.map((item) => (
          <div
            key={item.id}
            className="gap-2 my-2 flex border border-red-300 mx-3.5"
          >
            <span className="px-4 min-w-44  bg-amber-200 py-1 rounded-md">
              {item.todo}
            </span>
            <div className="flex">
              {updateId == item.id ? (
                <div>
                  <input
                    type="text"
                    value={updateText}
                    onChange={(e) => setUpdateText(e.target.value)}
                    placeholder="update todo"
                    className="border border-red-300 mx-3.5 my-1 min-w-24"
                  />
                  <button
                    className="px-4 py-2 bg-blue-400 text-white rounded-lg border-0"
                    onClick={() => saveHandler()}
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div>
                  {/* <span className="min-w-20">{item.todo}</span> */}
                  <button
                    className="px-4 py-2 bg-blue-400 text-white rounded-lg border-0"
                    onClick={() => updateStart(item.id)}
                  >
                    Update
                  </button>
                </div>
              )}
            </div>

            <button
              className="px-4 py-2 bg-blue-400 text-white rounded-lg border-0"
              onClick={() => deleteHandler(item.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListAndKey;

/*
import React, { useState } from "react";

function ListAndKey() {
  const [text, setText] = useState("");
  const [updateText, setUpdateText] = useState("");
  const [editId, setEditId] = useState(null);

  const [todoList, setTodoList] = useState([
    { id: crypto.randomUUID(), todo: "buy grocery" },
    { id: crypto.randomUUID(), todo: "buy fruits" },
    { id: crypto.randomUUID(), todo: "buy veg" },
    { id: crypto.randomUUID(), todo: "buy game" },
  ]);

  const addHandler = () => {
    if (text.trim().length === 0) return;
    setTodoList((prev) => [
      ...prev,
      { id: crypto.randomUUID(), todo: text },
    ]);
    setText("");
  };

  const startEdit = (item) => {
    setEditId(item.id);
    setUpdateText(item.todo);
  };

  const saveUpdate = () => {
    setTodoList((prev) =>
      prev.map((item) =>
        item.id === editId ? { ...item, todo: updateText } : item
      )
    );
    setEditId(null);
    setUpdateText("");
  };

  const deleteHandler = (id) => {
    setTodoList((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="enter todo"
      />
      <button onClick={addHandler}>Add</button>

      {todoList.map((item) => (
        <div key={item.id} className="flex gap-2 my-2">
          
          {editId === item.id ? (
            <>
              <input
                value={updateText}
                onChange={(e) => setUpdateText(e.target.value)}
              />
              <button onClick={saveUpdate}>Save</button>
            </>
          ) : (
            <>
              <span>{item.todo}</span>
              <button onClick={() => startEdit(item)}>Update</button>
            </>
          )}

          <button onClick={() => deleteHandler(item.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default ListAndKey;
*/
