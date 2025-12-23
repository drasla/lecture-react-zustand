import type { ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    fullWidth?: boolean;
    variant?: "primary" | "secondary" | "outline" | "ghost";
}

export const Button = ({ className, fullWidth, variant = "primary", ...props }: ButtonProps) => {
    return (
        <button
            className={twMerge(
                "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-main disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
                "h-10 px-4 py-2",
                fullWidth && "w-full",
                variant === "primary" &&
                    "bg-primary-main text-primary-contrastText hover:bg-primary-dark shadow-sm",
                variant === "secondary" &&
                    "bg-secondary-main text-secondary-contrastText hover:bg-secondary-dark",
                variant === "outline" &&
                    "border border-divider bg-transparent hover:bg-background-paper text-text-default",
                variant === "ghost" && "hover:bg-background-paper text-text-default",
                className,
            )}
            {...props}
        />
    );
};
