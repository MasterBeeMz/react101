import { useTodoStore } from "../store/todoStore";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const todos = useTodoStore((state) => state.todos);

  return (
    <div>
      <h2>Todo List</h2>
      {todos.length === 0 && <p>ไม่มี Todo</p>}
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
