import { useState } from "react";
export function NewTodoForm({ onSubmit /*props*/ }) {
  const [newIteam, setNewIteam] = useState("");
  function handelSubmit(e) {
    e.preventDefault();
    if (newIteam === "") return;
    onSubmit(newIteam); // this take the newIteam and pass it as arrgument
    setNewIteam(""); // reset the value to an empty string
  }
  return (
    <form onSubmit={handelSubmit} className="new-item-form">
      <div>
        <label htmlFor="item">New Item</label>
        <input
          value={newIteam}
          onChange={(e) => setNewIteam(e.target.value)}
          placeholder="Enter Task"
          type="text"
          id="item"
        />
      </div>
      <button className="btn">Add</button>
    </form>
  );
}
