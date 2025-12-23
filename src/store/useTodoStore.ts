import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Todo {
    id: string;
    text: string;
    completed: boolean;
}

interface TodoState {
    todos: Todo[];
    addTodo: (text: string) => void;
    toggleTodo: (id: string) => void;
    removeTodo: (id: string) => void;
}

export const useTodoStore = create<TodoState>()(
    persist(
        set => ({
            todos: [],
            addTodo: text =>
                set(state => ({
                    todos: [...state.todos, { id: crypto.randomUUID(), text, completed: false }],
                })),
            toggleTodo: id =>
                set(state => ({
                    todos: state.todos.map(todo =>
                        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
                    ),
                })),
            removeTodo: id =>
                set(state => ({
                    todos: state.todos.filter(todo => todo.id !== id),
                })),
        }),
        { name: "todo-local-storage" },
    ),
);
