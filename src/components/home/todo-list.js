import NewTaskButton from "./new-task-button";

export default function TodoList() {
  return (
    <div className="min-h-screen px-6 md:px-20 py-10 
      bg-background text-foreground transition">

      <div className="flex gap-3 items-center mb-10">
        <button className="px-4 py-2 rounded-lg bg-main-2 text-white">All</button>
        <button className="px-4 py-2">
          Today
        </button>
        <button className="px-4 py-2">
          Completed
        </button>

        <NewTaskButton />

      </div>

    </div>
  );
}
