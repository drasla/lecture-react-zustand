import { useAuthStore } from '../store/useAuthStore';
import { Navigate } from "react-router";

interface Props {
    children: React.ReactNode;
}

export default function ProtectedRoute({ children }: Props) {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    if (!isAuthenticated) return <Navigate to="/sign-in" replace />;
    return <>{children}</>;
}