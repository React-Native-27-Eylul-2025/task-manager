import { create } from "zustand";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

interface TodoStore {
  todoList: Todo[];
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
}

export const useTodo = create<TodoStore>((set) => ({
  todoList: [],
  addTodo: (text) =>
    set((state) => ({
      todoList: [
        ...state.todoList,
        { id: Date.now().toString(), text: text, completed: false },
      ],
    })),
  toggleTodo: (id) =>
    set((state) => ({
      todoList: state.todoList.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    })),
  deleteTodo: (id) =>
    set((state) => ({
      todoList: state.todoList.filter((todo) => todo.id !== id),
    })),
}))