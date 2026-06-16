import { useState } from "react";
import ToDoInput from "./components/ToDoInput";
import ToDoList from "./components/ToDoList";
import type { Todo } from "./types/ItemTypes";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [list, setList] = useState<Todo[]>([]);

  const handleDelete = (id: string) => {
    setList(list.filter((item) => item.id !== id));
  };

  const handleList = (text: string) => {
    const item: Todo = { id: uuidv4(), text, completed: false };
    setList([...list, item]);
  };

  const changeCompleted = (id: string) => {
    setList((prevlist) =>
      prevlist.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  return (
    <>
      <div className="flex flex-col items-center gap-4 p-4 bg-violet-300 min-h-screen">
        <div className="flex flex-col items-center bg-white p-4 gap-4 rounded min-w-75 min-h-75 border-2 border-violet-400">
          <h1 className="text-3xl font-bold">ToDo List</h1>

          <div className="flex flex-col gap-4">
            <ToDoInput handleInput={handleList} />
          </div>

          <div className="flex flex-col gap-4 w-full">
            <ToDoList
              list={list}
              onDelete={handleDelete}
              changeCompleted={changeCompleted}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
