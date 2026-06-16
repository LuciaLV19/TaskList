import ToDoItem from "./ToDoItem";
import type { Todo } from "../types/ItemTypes";

type PropsList = {
  list: Todo[];
  onDelete: (id: string) => void;
  changeCompleted: (id: string) => void;
};

function ToDoList({ list, onDelete, changeCompleted }: PropsList) {
  return (
    <>
      {list.map((item) => (
        <ToDoItem
          key={item.id}
          todo={item}
          onDelete={onDelete}
          changeCompleted={changeCompleted}
        ></ToDoItem>
      ))}
    </>
  );
}

export default ToDoList;
