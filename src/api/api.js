const BASE_URL = "https://crudify.dev/api/v1/todo-lists";
const TOKEN =
    "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJuYXN0YXJhbnNhcnphZWltMDNAZ21haWwuY29tIiwiaWF0IjoxNzU0MjIyODA5fQ.BcuGTgoXaaNuGNXEVd9p22v_e4lizjkfZ0lI0x-f8n8";


// GET tasks
export const getTasks = async () => {
    const response = await fetch(BASE_URL, {
        headers: {
            "Content-Type": "application/json",
            Authorization: TOKEN,
        },
        cache: "no-store",
    });

    if (!response.ok) throw new Error("Failed to fetch tasks");

    const data = await response.json();
    return data;
};

// PATCH task (update isDone)
export const patchTask = async (task) => {
    const res = await fetch(`${BASE_URL}/${task.id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: TOKEN,
        },
        body: JSON.stringify({
            ...task,
            isDone: !task.isDone,
        }),
    });

    if (!res.ok) throw new Error("Failed to update task");
    const data = res.json();
    return data
};

// POST task (add new task)
export const createTask = async (taskText) => {
    const response = await fetch(BASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: TOKEN,
        },
        body: JSON.stringify({ task: taskText }),
    });

    if (!response.ok) throw new Error("Failed to create task");
    const data = await response.json();
    return data;
};