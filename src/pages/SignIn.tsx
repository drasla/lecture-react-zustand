import { useForm } from "react-hook-form";
import { useAuthStore, type User } from "../store/useAuthStore";
import { Link, useNavigate } from "react-router";
import { Input } from "../components/ui/Input.tsx";
import { Button } from "../components/ui/Button.tsx";

interface SignInFormValues {
    email: string;
    password: string;
}

export default function SignIn() {
    const navigate = useNavigate();
    const login = useAuthStore(state => state.login);

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<SignInFormValues>();

    const onSubmit = (data: SignInFormValues) => {
        const { email, password } = data;

        // 1. 로컬스토리지에서 유저 목록 조회
        const storedUsersJson = localStorage.getItem("mock_db_users");
        const storedUsers: User[] = storedUsersJson ? JSON.parse(storedUsersJson) : [];

        // 2. 일치하는 유저 찾기
        const foundUser = storedUsers.find(
            user => user.email === email && user.password === password,
        );

        if (foundUser) {
            // 3. 로그인 성공 처리
            login({
                userId: foundUser.userId,
                email: foundUser.email,
                name: foundUser.name,
                password: foundUser.password,
            });
            navigate("/");
        } else {
            // 4. 로그인 실패 처리 (root 에러 설정)
            setError("root", {
                type: "manual",
                message: "이메일 또는 비밀번호가 일치하지 않습니다.",
            });
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4 bg-background-default transition-colors duration-300">
            <div className="w-full max-w-md p-8 space-y-6 rounded-xl shadow-lg border border-divider bg-background-paper transition-colors duration-300">
                <h2 className="text-2xl font-bold text-center text-text-default">Sign In</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {/* 이메일 필드 */}
                    <Input
                        label="Email"
                        type="email"
                        placeholder="user@example.com"
                        error={errors.email}
                        // registration prop 사용
                        registration={register("email", {
                            required: "이메일을 입력해주세요.",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "올바른 이메일 형식이 아닙니다.",
                            },
                        })}
                    />

                    {/* 비밀번호 필드 */}
                    <Input
                        label="Password"
                        type="password"
                        error={errors.password}
                        registration={register("password", {
                            required: "비밀번호를 입력해주세요.",
                        })}
                    />

                    {/* 로그인 실패 에러 메시지 (root 에러) */}
                    {errors.root && (
                        <div className="p-3 rounded bg-error-main/10 text-error-main text-sm text-center font-medium animate-pulse">
                            {errors.root.message}
                        </div>
                    )}

                    <Button type="submit" fullWidth>
                        Sign In
                    </Button>
                </form>

                <div className="text-center mt-4">
                    <Link
                        to="/sign-up"
                        className="text-sm text-primary-main hover:underline font-medium">
                        계정이 없으신가요? 회원가입
                    </Link>
                </div>
            </div>
        </div>
    );
}
