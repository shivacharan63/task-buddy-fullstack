
function ProgressTracker({ tasks }) {
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const progress =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="progress-tracker">
      <h2>Task Progress</h2>

      <p>
        Completed: {completedTasks} / {totalTasks}
      </p>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <p>{progress}% Completed</p>
    </div>
  );
}

export default ProgressTracker;
