import React, { useState, useEffect } from "react";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");
  const [date, setDate] = useState(""); // new date state
  const [view, setView] = useState("add");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (input.trim() === "" || date === "") return;
    setTasks([
      ...tasks,
      { id: Date.now(), text: input, date: date, completed: false },
    ]);
    setInput("");
    setDate("");
    setView("list");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="app-container">
     
      <div className="desktop-layout">
        
        <div className="task-input">
          <h2>Add Task</h2>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter a task"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <button onClick={addTask}> Add</button>
          <p className="task-counter">
            Pending tasks: {tasks.filter((t) => !t.completed).length}
          </p>
        </div>

       
        <div className="task-list">
          <TaskList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} />
        </div>
      </div>

     
      <div className="mobile-layout">
        {view === "add" ? (
          <div className="task-input mobile">
            <h2>Add Task</h2>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter a task"
            />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            <button onClick={addTask}> Add</button>

            <button className="show-btn" onClick={()=> setView("list")}>Show Tasks</button>
            
            <p className="task-counter">
              Pending tasks: {tasks.filter((t) => !t.completed).length}
            </p>
          </div>
        ) : (
          <div className="task-list mobile">
            <button className="back-btn" onClick={() => setView("add")}>
               Back
            </button>
            <TaskList
              tasks={tasks}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
