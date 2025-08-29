import { useState } from "react";

export function useTasks() {
  const [tasks, setTasks] = useState([]);

  // ➕ Add task
  const addTask = (title) => {
    const newTask = {
      id: Date.now(),
      title,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  // ✅ Toggle complete
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // 📝 Edit task
  const editTask = (id, newTitle) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, title: newTitle } : task
    ));
  };

  // ❌ Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Derived lists
  const completedTasks = tasks.filter(task => task.completed);
  const activeTasks = tasks.filter(task => !task.completed);

  return {
    tasks,
    addTask,
    toggleTask,
    editTask,
    deleteTask,
    completedTasks,
    activeTasks,
  };
}
