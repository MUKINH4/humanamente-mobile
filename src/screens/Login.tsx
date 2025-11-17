import { Alert } from "react-native";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../hooks/useAuth";
import type { Login } from "../types/Auth";


const LoginScreen = () => {
    const { login } = useAuth();

    const handleLogin = async (data: Login) => {
        try {
            await login(data as Login);
        } catch (error) {
            console.error('Erro no login:', error);
        }
    };
    return (
        <AuthForm mode="login" onSubmit={handleLogin}/>
    );
};

export default LoginScreen;