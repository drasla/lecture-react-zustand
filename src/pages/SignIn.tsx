import { useForm } from 'react-hook-form';
import { useAuthStore } from '../store/useAuthStore';
import { twMerge } from "tailwind-merge";
import { Link, useNavigate } from "react-router";

interface SignInFormValues {
    email: string;
    password: string;
}

export default function SignIn() {
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<SignInFormValues>();

    const onSubmit = (data: SignInFormValues) => {
        const { email, password } = data;

        // 1. 로컬스토리지에서 유저 목록 조회
        const storedUsersJson = localStorage.getItem('mock_db_users');
        const storedUsers = storedUsersJson ? JSON.parse(storedUsersJson) : [];

        // 2. 일치하는 유저 찾기
        const foundUser = storedUsers.find(
            (user: any) => user.email === email && user.password === password
        );

        if (foundUser) {
            // 3. 로그인 성공 처리
            login({
                id: foundUser.userId,
                email: foundUser.email,
                name: foundUser.name,
            });
            navigate('/');
        } else {
            // 4. 로그인 실패 처리 (root 에러 설정)
            setError('root', {
                type: 'manual',
                message: '이메일 또는 비밀번호가 일치하지 않습니다.',
            });
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4 bg-background-default transition-colors duration-300">
            <div className="w-full max-w-md p-8 space-y-6 rounded-xl shadow-lg border border-divider bg-background-paper transition-colors duration-300">
                <h2 className="text-2xl font-bold text-center text-text-default">Sign In</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                    {/* 이메일 필드 */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-text-default">Email</label>
                        <input
                            type="email"
                            {...register('email', {
                                required: '이메일을 입력해주세요.',
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: '올바른 이메일 형식이 아닙니다.'
                                }
                            })}
                            className={twMerge(
                                "w-full p-2 rounded border bg-background-default text-text-default outline-none transition-all",
                                errors.email
                                    ? "border-error-main focus:ring-error-main"
                                    : "border-divider focus:ring-2 focus:ring-primary-main focus:border-transparent"
                            )}
                            placeholder="user@example.com"
                        />
                        {errors.email && (
                            <p className="text-xs text-error-main mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    {/* 비밀번호 필드 */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-text-default">Password</label>
                        <input
                            type="password"
                            {...register('password', {
                                required: '비밀번호를 입력해주세요.'
                            })}
                            className={twMerge(
                                "w-full p-2 rounded border bg-background-default text-text-default outline-none transition-all",
                                errors.password
                                    ? "border-error-main focus:ring-error-main"
                                    : "border-divider focus:ring-2 focus:ring-primary-main focus:border-transparent"
                            )}
                        />
                        {errors.password && (
                            <p className="text-xs text-error-main mt-1">{errors.password.message}</p>
                        )}
                    </div>

                    {/* 로그인 실패 에러 메시지 (root 에러) */}
                    {errors.root && (
                        <div className="p-3 rounded bg-error-main/10 text-error-main text-sm text-center font-medium animate-pulse">
                            {errors.root.message}
                        </div>
                    )}

                    <button
                        type="submit"
                        className={twMerge(
                            "w-full py-2 px-4 rounded-md font-medium transition-colors shadow-sm",
                            "bg-primary-main text-primary-contrastText hover:bg-primary-dark active:scale-[0.98]"
                        )}
                    >
                        Sign In
                    </button>
                </form>

                <div className="text-center mt-4">
                    <Link to="/sign-up" className="text-sm text-primary-main hover:underline font-medium">
                        계정이 없으신가요? 회원가입
                    </Link>
                </div>
            </div>
        </div>
    );
}