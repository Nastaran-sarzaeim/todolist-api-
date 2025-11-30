'use client'
import React, { useState } from "react";
import { AddCircle } from "iconsax-react";

export default function NewTaskButton() {
  const [open, setOpen] = useState(false);
  const [task, setTask] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!task) return;
    setLoading(true);

    try {
      const response = await fetch("https://crudify.dev/api/v1/todo-lists", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJuYXN0YXJhbnNhcnphZWltMDNAZ21haWwuY29tIiwiaWF0IjoxNzU0MjIyODA5fQ.BcuGTgoXaaNuGNXEVd9p22v_e4lizjkfZ0lI0x-f8n8",
        },
        body: JSON.stringify({
          task: task,
        }),
      });

      if (!response.ok) throw new Error("Failed to create task");

      const data = await response.json();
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
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-foreground/10"
            onClick={() => setOpen(false)}
          ></div>

          {/* Modal content */}
          <div className="bg-background rounded-lg p-6 w-full max-w-md mt-20 relative z-10">
            <h1 className="text-2xl font-bold mb-4 text-main-2">New Task</h1>

            <input
              type="text"
              placeholder="Write your Task"
              className="w-full border border-light-3 dark:border-dark-3  rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-main-2"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />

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
                  <div className="flex flex-row gap-2">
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
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      ></path>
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
