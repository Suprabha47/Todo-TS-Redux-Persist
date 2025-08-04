import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "./redux/store";
import { addTodo, deleteTodo, toggleTodo } from "./redux/todoSlice";

const App = () => {
  const [input, setInput] = useState<string>("");
  const todos = useSelector((state: RootState) => state.todo.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (input.trim() === "") return;
    dispatch(addTodo(input));
    setInput("");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      <h1 className="text-4xl text-blue-400 font-bold mb-6">Todo App</h1>
      <div className="flex gap-4 mb-8 w-full max-w-md">
        <input
          type="text"
          value={input}
          placeholder="Add todo ..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none "
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-blue-400 text-white rounded-md hover:bg-blue-500 transition focus:outline-none"
        >
          Add Todo
        </button>
      </div>
      <ul className="w-full max-w-md space-y-3">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex justify-between items-center bg-white px-4 py-3 rounded-md shadow-sm border border-gray-200"
          >
            <span
              onClick={() => dispatch(toggleTodo(todo.id))}
              className={`cursor-pointer flex-1 break-all whitespace-pre-wrap ${
                todo.completed ? "line-through text-gray-400" : "text-gray-800"
              }`}
            >
              {todo.task}
            </span>
            <button
              className="cursor-pointer ml-4 text-red-500 hover:text-red-700 transition text-xl"
              onClick={() => dispatch(deleteTodo(todo.id))}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
