import { useTodoStore } from "../store/todoStore";
import type { Todo } from "../store/todoStore";

interface Props {
  todo: Todo;
}

const TodoItem = ({ todo }: Props) => {
  const removeTodo = useTodoStore((state) => state.removeTodo);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <span>{todo.text}</span>
      <button onClick={() => removeTodo(todo.id)}>ลบ</button>
    </div>
  );
};

export default TodoItem;
