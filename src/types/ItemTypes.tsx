export type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

export type PropsItem = {
  todo: Todo;
  onDelete: (id: string) => void;
  changeCompleted: (id: string) => void;
};
