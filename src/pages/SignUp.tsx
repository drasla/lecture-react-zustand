import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { Input } from "../components/ui/Input.tsx";
import { Button } from "../components/ui/Button.tsx";
import type { User } from "../store/useAuthStore.ts";

interface SignUpFormValues extends User {}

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
        const newUsers: User[] = [...existingUsers, data];
        localStorage.setItem("mock_db_users", JSON.stringify(newUsers));

        alert("회원가입이 완료되었습니다! 로그인 페이지로 이동합니다.");
        navigate("/sign-in");
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4 bg-background-default transition-colors duration-300">
            <div className="w-full max-w-md p-8 space-y-6 rounded-xl shadow-lg border border-divider bg-background-paper">
                <h2 className="text-2xl font-bold text-center text-text-default">Sign Up</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <Input
                        label="ID"
                        placeholder="user_id"
                        error={errors.userId}
                        // Spread 문법 대신 registration prop으로 전달
                        registration={register('userId', { required: '아이디를 입력해주세요.' })}
                    />

                    <Input
                        label="Email"
                        type="email"
                        placeholder="user@example.com"
                        error={errors.email}
                        registration={register('email', {
                            required: '이메일을 입력해주세요.',
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: '올바른 이메일 형식이 아닙니다.'
                            }
                        })}
                    />

                    <Input
                        label="Name"
                        placeholder="Gil Dong"
                        error={errors.name}
                        registration={register('name', { required: '이름을 입력해주세요.' })}
                    />

                    <Input
                        label="Password"
                        type="password"
                        error={errors.password}
                        registration={register('password', {
                            required: '비밀번호를 입력해주세요.',
                            minLength: { value: 4, message: '비밀번호는 4자 이상이어야 합니다.' }
                        })}
                    />

                    {/* 전체 에러 메시지 (중복 등) */}
                    {errors.root && (
                        <div className="p-3 rounded bg-error-main/10 text-error-main text-sm text-center font-medium">
                            {errors.root.message}
                        </div>
                    )}

                    <Button type="submit" fullWidth className="mt-2">
                        Create Account
                    </Button>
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
