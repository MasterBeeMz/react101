import { useState } from "react";
import { useTodoStore } from "../store/todoStore";

const TodoForm = () => {
  const [text, setText] = useState("");
  const addTodo = useTodoStore((state) => state.addTodo);

  const handleAdd = () => {
    if (!text.trim()) return;
    addTodo({ id: Date.now().toString(), text });
    setText("");
  };

  return (
    <div>
      <input
        type="text"
        placeholder="เขียน Todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAdd}>เพิ่ม</button>
    </div>
  );
};

export default TodoForm;
