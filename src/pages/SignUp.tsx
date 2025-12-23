import { useForm } from "react-hook-form";
import { twMerge } from "tailwind-merge";
import { Link, useNavigate } from "react-router";

interface SignUpFormValues {
    userId: string;
    email: string;
    name: string;
    password: string;
}

export default function SignUp() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
        setError,
    } = useForm<SignUpFormValues>();

    const onSubmit = (data: SignUpFormValues) => {
        // 1. 기존 유저 데이터 가져오기
        const existingUsersJson = localStorage.getItem("mock_db_users");
        const existingUsers: SignUpFormValues[] = existingUsersJson
            ? JSON.parse(existingUsersJson)
            : [];

        // 2. 중복 검사 (이메일 또는 아이디)
        const isDuplicate = existingUsers.some(
            user => user.email === data.email || user.userId === data.userId,
        );

        if (isDuplicate) {
            setError("root", {
                message: "이미 등록된 이메일 또는 아이디입니다.",
            });
            return;
        }

        // 3. 데이터 저장 (로컬스토리지에 추가)
        const newUsers = [...existingUsers, data];
        localStorage.setItem("mock_db_users", JSON.stringify(newUsers));

        alert("회원가입이 완료되었습니다! 로그인 페이지로 이동합니다.");
        navigate("/sign-in");
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4 bg-background-default transition-colors duration-300">
            <div className="w-full max-w-md p-8 space-y-6 rounded-xl shadow-lg border border-divider bg-background-paper">
                <h2 className="text-2xl font-bold text-center text-text-default">Sign Up</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-text-default">
                            ID
                        </label>
                        <input
                            type="text"
                            {...register("userId", { required: "아이디는 필수값입니다." })}
                            className={twMerge(
                                "w-full p-2 rounded border bg-background-default text-text-default outline-none transition-all",
                                errors.userId
                                    ? "border-error-main focus:ring-error-main"
                                    : "border-divider focus:ring-primary-main focus:ring-2",
                            )}
                            placeholder="사용자명을 입력해주세요."
                        />
                        {errors.userId && (
                            <p className="text-xs text-error-main mt-1">{errors.userId.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1 text-text-default">
                            Email
                        </label>
                        <input
                            type="email"
                            {...register("email", {
                                required: "이메일은 필수값입니다.",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "올바른 이메일 형식이 아닙니다.",
                                },
                            })}
                            className={twMerge(
                                "w-full p-2 rounded border bg-background-default text-text-default outline-none transition-all",
                                errors.email
                                    ? "border-error-main focus:ring-error-main"
                                    : "border-divider focus:ring-primary-main focus:ring-2",
                            )}
                            placeholder="이메일을 입력해주세요."
                        />
                        {errors.email && (
                            <p className="text-xs text-error-main mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1 text-text-default">
                            Name
                        </label>
                        <input
                            type="text"
                            {...register("name", { required: "이름은 필수값입니다." })}
                            className={twMerge(
                                "w-full p-2 rounded border bg-background-default text-text-default outline-none transition-all",
                                errors.name
                                    ? "border-error-main focus:ring-error-main"
                                    : "border-divider focus:ring-primary-main focus:ring-2",
                            )}
                            placeholder="이름을 입력해주세요."
                        />
                        {errors.name && (
                            <p className="text-xs text-error-main mt-1">{errors.name.message}</p>
                        )}
                    </div>

                    {/* 비밀번호 */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-text-default">
                            Password
                        </label>
                        <input
                            type="password"
                            {...register("password", {
                                required: "비밀번호는 필수값입니다.",
                                minLength: {
                                    value: 4,
                                    message: "비밀번호는 4자 이상이어야 합니다.",
                                },
                            })}
                            className={twMerge(
                                "w-full p-2 rounded border bg-background-default text-text-default outline-none transition-all",
                                errors.password
                                    ? "border-error-main focus:ring-error-main"
                                    : "border-divider focus:ring-primary-main focus:ring-2",
                            )}
                        />
                        {errors.password && (
                            <p className="text-xs text-error-main mt-1">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* 전체 에러 메시지 (중복 등) */}
                    {errors.root && (
                        <div className="p-3 rounded bg-error-main/10 text-error-main text-sm text-center font-medium">
                            {errors.root.message}
                        </div>
                    )}

                    <button
                        type="submit"
                        className={twMerge(
                            "w-full py-2 px-4 rounded-md font-medium transition-colors shadow-sm mt-2",
                            "bg-primary-main text-primary-contrastText hover:bg-primary-dark active:scale-[0.98]",
                        )}>
                        Create Account
                    </button>
                </form>

                <div className="text-center mt-4">
                    <Link
                        to="/sign-in"
                        className="text-sm text-primary-main hover:underline font-medium">
                        이미 계정이 있으신가요? 로그인
                    </Link>
                </div>
            </div>
        </div>
    );
}
