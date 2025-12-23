import { useAuthStore } from "../store/useAuthStore";
import { useThemeStore } from "../store/useThemeStore";
import { FiSun, FiMoon, FiLogOut } from "react-icons/fi";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { twMerge } from "tailwind-merge";

function NavBar() {
    const { isAuthenticated, logout, user } = useAuthStore();
    const { isDark, toggleTheme } = useThemeStore();
    const navigate = useNavigate();

    useEffect(() => {
        // index.css의 .dark 클래스 토글 로직과 연동
        const root = window.document.documentElement;
        if (isDark) root.classList.add("dark");
        else root.classList.remove("dark");
    }, [isDark]);

    const handleLogout = () => {
        logout();
        navigate("/sign-in");
    };

    return (
        <nav
            className={twMerge(
                ["sticky", "top-0", "z-50"],
                ["w-full", "h-16", "px-6"],
                ["flex", "items-center", "justify-between"],
                ["border-b", "border-divider", "bg-background-paper"],
                ["transition-colors", "duration-300"],
            )}>
            <Link
                to="/"
                className={twMerge(
                    ["text-xl", "font-bold", "text-primary-main", "hover:text-primary-dark"],
                    "transition-colors",
                )}>
                MyTodo
            </Link>

            <div className={twMerge("flex", "items-center", "gap-4")}>
                <button
                    onClick={toggleTheme}
                    className={twMerge(
                        ["p-2", "rounded-full", "text-text-default", "transition"],
                        "hover:bg-divider/20",
                    )}>
                    {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
                </button>

                {isAuthenticated ? (
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-medium hidden sm:block text-text-default">
                            {user?.name}
                        </span>
                        <button
                            onClick={handleLogout}
                            className={twMerge(
                                ["px-3", "py-1.5"],
                                ["flex", "items-center", "gap-2"],
                                ["text-sm", "font-medium", "text-error-main"],
                                ["bg-error-main/10", "rounded-md"],
                                "transition-colors",
                                "hover:bg-error-main/20",
                            )}>
                            <FiLogOut /> Logout
                        </button>
                    </div>
                ) : (
                    <div className="flex gap-2">
                        <Link
                            to="/sign-in"
                            className="text-sm font-medium px-3 py-2 text-text-default hover:text-primary-main transition-colors">
                            Sign In
                        </Link>
                        <Link
                            to="/sign-up"
                            className="text-sm font-medium px-4 py-2 rounded-md bg-primary-main text-primary-contrastText hover:bg-primary-dark transition-colors">
                            Sign Up
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default NavBar;
