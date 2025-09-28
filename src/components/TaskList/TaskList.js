import React from "react";

function TaskList({ tasks, toggleTask, deleteTask }) {
  return (
    <div>
      <h2>Your Tasks</h2>
      {tasks.length === 0 ? (
        <p className="empty">No tasks yet...</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li
              key={task.id}
              className={task.completed ? "done" : ""}
              onClick={() => toggleTask(task.id)}
            >
              <div>
                <span>{task.text}</span>
                <p className="task-date">📅 {task.date}</p>
              </div>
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
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
