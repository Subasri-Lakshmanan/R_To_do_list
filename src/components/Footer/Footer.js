import React from "react";

function Footer({ tasks, setFilter, clearCompleted }) {
  const remaining = tasks.filter((t) => !t.completed).length;

  return (
    <div className="footer">
      <span>{remaining} tasks left</span>
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>
      <button onClick={clearCompleted} style={{ marginLeft: "10px" }}>
        Clear Completed
      </button>
    </div>
  );
}

export default Footer;
