import type { Todo } from "../types/ItemTypes";
import { useState } from "react";

type PropsInput = {
  handleInput: (value: string) => void;
};

function ToDoInput({ handleInput }: PropsInput) {
  const [input, setInput] = useState("");

  return (
    <div className="flex">
      <input
        className="border-2 border-violet-500 rounded-l-xl focus:outline-none focus:border-purple-900 py-1 px-2"
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        className="bg-violet-500 p-2 rounded-r-xl text-sm text-white cursor-pointer hover:bg-violet-700 active:bg-violet-500"
        onClick={() => {
          if (!input.trim()) return;
          handleInput(input);
          setInput("");
        }}
      >
        Add Task
      </button>
    </div>
  );
}
export default ToDoInput;
