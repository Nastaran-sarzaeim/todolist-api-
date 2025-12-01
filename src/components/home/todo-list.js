'use client';

import { useState } from "react";
import NewTaskButton from "./new-task-button";
import TasksList from "./tasks-list";
import { patchTask } from "@/api/api";

export default function TodoList({ data }) {
  const [tasks, setTasks] = useState(data || []);
  const [pendingTaskId, setPendingTaskId] = useState(null);
  const [filter, setFilter] = useState("All"); // All | Today | Completed

  const toggleTask = async (task) => {
    setPendingTaskId(task.id);

    try {
      const updated = await patchTask(task);
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch (error) {
      console.error("Error updating task:", error);
    } finally {
      setPendingTaskId(null);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "All") return true;
    if (filter === "Completed") return task.isDone;
    if (filter === "Today") {
      const iranOffset = 3.5 * 60;
      const now = new Date();
      const iranNow = new Date(now.getTime() + iranOffset * 60 * 1000);
      const iranToday = iranNow.toISOString().slice(0, 10);

      const taskDateUtc = new Date(task.createdAt);
      const taskIranTime = new Date(taskDateUtc.getTime() + iranOffset * 60 * 1000);
      const taskDate = taskIranTime.toISOString().slice(0, 10);
  
      return taskDate === iranToday;
    }
    return true;
  });
  

  return (
    <div className="min-h-screen px-6 md:px-20 py-10 bg-background text-foreground transition">
      <div className="flex gap-3 items-center mb-10">
        {["All", "Today", "Completed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg cursor-pointer ${
              filter === f ? "bg-main-2 text-white" : "text-171717"
            }`}
          >
            {f}
          </button>
        ))}

        <NewTaskButton setTasks={setTasks} />
      </div>

      <TasksList
        tasks={filteredTasks}
        toggleTask={toggleTask}
        pendingTaskId={pendingTaskId}
        filter={filter}
      />
    </div>
  );
}
