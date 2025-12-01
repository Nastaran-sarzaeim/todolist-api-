export default function TasksList({ tasks, toggleTask, pendingTaskId, filter }) {
  const iranOffset = 3.5 * 60 * 60 * 1000;

  const now = new Date();
  const iranToday = new Date(now.getTime() + iranOffset).toISOString().slice(0, 10);

  const todayTasks = tasks.filter((task) => {
    const date = new Date(new Date(task.createdAt).getTime() + iranOffset)
      .toISOString()
      .slice(0, 10);
    return date === iranToday;
  });

  const notDoneToday = todayTasks.filter((t) => !t.isDone);
  const doneToday = todayTasks.filter((t) => t.isDone);
  const doneAll = tasks.filter((t) => t.isDone);
  const notDoneAll = tasks.filter((t) => !t.isDone);

  const renderTask = (task) => (
    <div
      key={task.id}
      className="flex items-center gap-4 bg-muted p-4 rounded-sm border border-shade-3 mb-3 relative"
    >
      <div
        onClick={() => toggleTask(task)}
        className={`w-4 h-4 flex items-center justify-center border-2 rounded cursor-pointer
          ${task.isDone ? "bg-main-2 border-main-2" : "bg-white border-gray-300"}
          ${pendingTaskId === task.id ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        {task.isDone && (
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" fill="none"
            viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>

      <span className={task.isDone ? "line-through text-gray-dark text-base" : "text-base"}>
        {task.task}
      </span>

      {pendingTaskId === task.id && (
        <span className="absolute right-4 text-sm text-gray-500 animate-pulse">Updating...</span>
      )}
    </div>
  );

  return (
    <div className="mb-10">

      {filter === "All" && (
        <>
          <h3 className="text-sm text-gray-light mb-2">Today</h3>
          {notDoneAll.map(renderTask)}
          <br />

          <h3 className="text-sm text-gray-light mb-2">Completed</h3>
          {doneAll.map(renderTask)}
        </>
      )}

      {filter === "Today" && (
        <>
          <h3 className="text-sm text-gray-light mb-2">Today</h3>
          {notDoneToday.length === 0 && <p>No tasks found.</p>}
          {notDoneToday.map(renderTask)}

          <br />
          <h3 className="text-sm text-gray-light mb-2">Completed Today</h3>
          {doneToday.length === 0 && <p>No completed tasks.</p>}
          {doneToday.map(renderTask)}
        </>
      )}

      {filter === "Completed" && (
        <>
          <h3 className="text-sm text-gray-light mb-2">Completed</h3>
          {doneAll.length === 0 && <p>No completed tasks.</p>}
          {doneAll.map(renderTask)}
        </>
      )}
    </div>
  );
}
