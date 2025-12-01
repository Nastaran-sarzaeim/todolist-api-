'use client';
import React, { useState } from "react";
import { AddCircle } from "iconsax-react";
import { createTask } from "@/api/api";

export default function NewTaskButton({ setTasks }) {
  const [open, setOpen] = useState(false);
  const [task, setTask] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!task) return;
    setLoading(true);

    try {
      const newTask = await createTask(task);

      setTasks((prev) => [...prev, newTask]);

      setTask("");
      setOpen(false);
    } catch (error) {
      console.error("Error creating task:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        className="ml-auto px-4 py-2 rounded-lg bg-main-2 text-white flex items-center gap-2 cursor-pointer"
        onClick={() => setOpen(true)}
      >
        <AddCircle size={24} color="#fff" />
        New Task
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center">
          <div
            className="absolute inset-0 bg-foreground/10"
            onClick={() => setOpen(false)}
          ></div>

          <div className="bg-background rounded-lg p-6 w-full max-w-2xl mt-20 relative z-10 mx-6 sm:mx-10">
            <h1 className="text-2xl font-bold mb-4 text-main-2">New Task</h1>
            <div className="relative w-full mb-4">
              <input
                type="text"
                placeholder="Write your Task"
                className="peer w-full border border-shade-3 rounded-sm p-4 mb-4 focus:outline-none focus:ring-1 focus:ring-main-2"
                value={task}
                onChange={(e) => setTask(e.target.value)}
              />
              <span className="absolute left-2 bottom-9 h-4 bg-main-2 w-0 peer-focus:w-0.5 transition-all"></span>
            </div>

            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 rounded-lg bg-shade-3 text-171717"
                onClick={() => setOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded-lg bg-main-2 text-white"
                onClick={handleCreate}
                disabled={loading}
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      />
                    </svg>
                    Creating...
                  </div>
                ) : (
                  "Create"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
