import React from "react";
import "./TaskItem.css";

function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <li
      className={`task ${task.completed ? "done" : ""}`}
      onClick={() => toggleTask(task.id)}
    >
      <span>{task.text}</span>
      <button
        className="delete-btn"
        onClick={(e) => {
          e.stopPropagation();
          deleteTask(task.id);
        }}
      >
        ✖
      </button>
    </li>
  );
}

export default TaskItem;
