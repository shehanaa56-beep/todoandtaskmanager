export default function TaskStats({ tasks, completedTasks }) {
  const remaining = tasks.length - completedTasks.length;
  return (
    <div className="stats">
      <div className="stat">
        <div className="label">Total</div>
        <div className="kpi">{tasks.length}</div>
      </div>
      <div className="stat">
        <div className="label">Completed</div>
        <div className="kpi">{completedTasks.length}</div>
      </div>
      <div className="stat">
        <div className="label">Remaining</div>
        <div className="kpi">{remaining}</div>
      </div>
    </div>
  );
}
