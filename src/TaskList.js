export default function TaskList({ tasks, toggleTask, deleteTask }) {
  return (
    <div>
      <h2>All Tasks</h2>
      <ul className="task-list">
        {tasks.map((task) => (
          <li
            key={task.id}
            className={`task-item ${task.completed ? "completed" : ""}`}
          >
            <input
              className="checkbox"
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <div className="task-title">{task.title}</div>
            <div className="actions">
              {/* Example edit button hook-up if you add inline edit later */}
              {/* <button className="icon-btn">✏️</button> */}
              <button className="icon-btn danger" onClick={() => deleteTask(task.id)}>
                🗑️
              </button>
            </div>
          </li>
        ))}
        {tasks.length === 0 && (
          <li className="task-item">
            <span />
            <div className="task-title" style={{ opacity: 0.7 }}>
              No tasks yet — add one above.
            </div>
            <span />
          </li>
        )}
      </ul>
    </div>
  );
}
