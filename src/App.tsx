
import SignIn from './pages/SignIn';
import TodoPage from './pages/TodoPage';
import ProtectedRoute from './components/ProtectedRoute';
import { BrowserRouter, Route, Routes } from "react-router";
import NavBar from "./components/NavBar";
import SignUp from "./pages/SignUp.tsx";

function App() {
    return (
        <BrowserRouter>
            <div className="min-h-screen flex flex-col bg-background-default transition-colors duration-300">
                <NavBar />
                <main className="flex-1 container mx-auto px-4">
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <ProtectedRoute>
                                    <TodoPage />
                                </ProtectedRoute>
                            }
                        />
                        <Route path="/sign-in" element={<SignIn />} />
                        <Route path="/sign-up" element={<SignUp />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;