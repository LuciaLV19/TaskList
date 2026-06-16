import type { PropsItem } from "../types/ItemTypes";

function ToDoItem({ todo, onDelete, changeCompleted }: PropsItem) {
  return (
    <div
      onClick={() => {
        changeCompleted(todo.id);
      }}
      className={
        todo.completed
          ? "flex cursor-pointer items-center bg-yellow-100 justify-between p-2 rounded hover:outline-1 w-full"
          : "flex cursor-pointer items-center bg-violet-300 justify-between p-2 rounded hover:bg-violet-200 w-full"
      }
    >
      <span className={todo.completed ? "line-through" : ""}>{todo.text}</span>
      <button
        className="flex bg-violet-500 w-6 h-6 justify-center items-center pb-1 rounded-full text-sm text-white cursor-pointer hover:bg-violet-700 active:bg-violet-500"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(todo.id);
        }}
      >
        x
      </button>
    </div>
  );
}

export default ToDoItem;
