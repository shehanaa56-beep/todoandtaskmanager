export default function CompletedTasks({ tasks }) {
  return (
    <div>
      <h2>✅ Completed</h2>
      <ul className="task-list">
        {tasks.length === 0 && (
          <li className="task-item">
            <span />
            <div className="task-title" style={{ opacity: 0.7 }}>
              Nothing completed yet.
            </div>
            <span />
          </li>
        )}
        {tasks.map((task) => (
          <li key={task.id} className="task-item completed">
            <span />
            <div className="task-title">{task.title}</div>
            <span />
          </li>
        ))}
      </ul>
    </div>
  );
}

