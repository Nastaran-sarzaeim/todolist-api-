import { getTasks } from "@/api/api";
import TodoList from "@/components/home/todo-list";

export default async function HomePage() {
  const data = await getTasks()
  return (
    <TodoList data={data} />
  );
}