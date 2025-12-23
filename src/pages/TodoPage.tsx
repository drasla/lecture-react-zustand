import { useState } from 'react';
import { useTodoStore } from '../store/useTodoStore';
import { FiTrash2, FiCheck, FiPlus } from 'react-icons/fi';
import { twMerge } from "tailwind-merge";

export default function TodoPage() {
    const [input, setInput] = useState('');
    const { todos, addTodo, toggleTodo, removeTodo } = useTodoStore();

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        addTodo(input);
        setInput('');
    };

    return (
        <div className="max-w-2xl mx-auto mt-10 p-4">
            <h1 className="text-3xl font-bold mb-8 text-center text-primary-main">My Tasks</h1>

            {/* 입력 폼 */}
            <form onSubmit={handleAdd} className="flex gap-2 mb-8">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="할 일을 입력하세요..."
                    className="flex-1 p-3 rounded-lg border border-divider bg-background-paper text-text-default placeholder:text-text-disabled focus:ring-2 focus:ring-primary-main outline-none transition-all shadow-sm"
                />
                <button
                    type="submit"
                    className="p-3 rounded-lg transition-colors flex items-center gap-2 bg-primary-main text-primary-contrastText hover:bg-primary-dark shadow-sm"
                >
                    <FiPlus size={20} /> <span className="hidden sm:inline">Add</span>
                </button>
            </form>

            {/* 리스트 */}
            <div className="space-y-3">
                {todos.length === 0 && (
                    <p className="text-center text-text-disabled mt-10">할 일이 없습니다. 새로 추가해보세요!</p>
                )}
                {todos.map((todo) => (
                    <div
                        key={todo.id}
                        className={twMerge(
                            "flex items-center justify-between p-4 rounded-lg shadow-sm border border-divider transition-all duration-300",
                            "bg-background-paper", // 기본 배경 (Paper)
                            todo.completed && "opacity-60"
                        )}
                    >
                        <div className="flex items-center gap-3 flex-1 overflow-hidden">
                            <button
                                onClick={() => toggleTodo(todo.id)}
                                className={twMerge(
                                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                                    todo.completed
                                        ? "bg-success-main border-success-main text-success-contrastText"
                                        : "border-text-disabled hover:border-primary-main"
                                )}
                            >
                                {todo.completed && <FiCheck size={14} />}
                            </button>
                            <span
                                className={twMerge(
                                    "text-lg truncate text-text-default",
                                    todo.completed && "line-through text-text-disabled"
                                )}
                            >
                {todo.text}
              </span>
                        </div>
                        <button
                            onClick={() => removeTodo(todo.id)}
                            className="p-2 transition-colors text-text-disabled hover:text-error-main"
                        >
                            <FiTrash2 size={18} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}