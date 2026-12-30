function TaskList({ tasks, toggleTask, deleteTask }) {
  return (
    <div className="task-list">
      <h2>My Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks added yet. Add your first task!</p>
      ) : (
        tasks.map((task) => (
          <div className="task-item" key={task._id}>
            <div>
              <h3
                style={{
                  textDecoration: task.completed
                    ? "line-through"
                    : "none"
                }}
              >
                {task.text}
              </h3>

              <p>
                Priority: {task.priority} | Category: {task.category}
              </p>
            </div>

            <div>
              <button onClick={() => toggleTask(task._id)}>
                {task.completed ? "Undo" : "Complete"}
              </button>

              <button onClick={() => deleteTask(task._id)}>
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;