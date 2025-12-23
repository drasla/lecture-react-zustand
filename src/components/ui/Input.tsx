import type { InputHTMLAttributes } from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { twMerge } from "tailwind-merge";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: FieldError;
    // React Hook Form의 register() 리턴값을 통째로 받기 위한 prop
    registration?: Partial<UseFormRegisterReturn>;
}

export const Input = ({
    className,
    type,
    label,
    error,
    registration, // register(...) 결과가 여기로 들어옵니다
    ...props
}: InputProps) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium mb-1 text-text-default">{label}</label>
            )}
            <input
                type={type}
                className={twMerge(
                    "flex w-full rounded-md border px-3 py-2 text-sm outline-none transition-all file:border-0 file:bg-transparent file:text-sm file:font-medium",
                    "bg-background-default text-text-default placeholder:text-text-disabled",
                    "focus:ring-2 focus:ring-primary-main focus:border-transparent",
                    "disabled:cursor-not-allowed disabled:opacity-50",
                    error ? "border-error-main focus:ring-error-main" : "border-divider",
                    className,
                )}
                // register 함수가 준 { name, ref, onChange, onBlur }를 여기서 펼칩니다.
                {...registration}
                {...props}
            />
            {error && (
                <p className="text-xs text-error-main mt-1 font-medium animate-pulse">
                    {error.message}
                </p>
            )}
        </div>
    );
};
