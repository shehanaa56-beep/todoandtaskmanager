import { useState } from "react";
import { useTasks } from "./useTasks";
import TaskList from "./TaskList";
import CompletedTasks from "./CompletedTasks";
import TaskStats from "./TaskStats";
import "./App.css";

export default function App() {
  const { tasks, addTask, toggleTask, deleteTask, completedTasks } = useTasks();
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim()) { addTask(input.trim()); setInput(""); }
  };

  return (
    <div className="app">
      <h1>To-Do & Task Manager ✅</h1>
      <p className="sub">Add tasks, tick them off, and track your progress.</p>

      <div className="input-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="New task…"
          onKeyDown={(e)=> e.key === "Enter" && handleAdd()}
        />
        <button className="btn" onClick={handleAdd} disabled={!input.trim()}>
          Add
        </button>
      </div>

      <div className="panel">
        <TaskList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} />
      </div>

      <div className="panel">
        <CompletedTasks tasks={completedTasks} />
      </div>

      <TaskStats tasks={tasks} completedTasks={completedTasks} />
    </div>
  );
}


