import { NavigationProp, useNavigation } from "@react-navigation/native";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../hooks/useAuth";
import type { Login, Register } from "../types/Auth";
import { AuthNavigation } from "../types/Navigation";
import { Alert } from "react-native";


const RegisterScreen = () => {
    const { register } = useAuth();

    const navigation = useNavigation<NavigationProp<AuthNavigation>>();

    const handleRegister = async (data: Register | Login) => {
        try {
            const response = await register(data as Register);
            if (!response) {
                Alert.alert('Erro de Registro', 'Não foi possível registrar. Por favor, tente novamente.');
                return;
            }
            Alert.alert('Registro bem-sucedido', 'Você foi registrado com sucesso! Faça login para continuar.');
            navigation.navigate('Login');
        } catch (error) {
            console.error('Erro no registro:', error);
        }
    };

    return (
        <AuthForm mode="register" onSubmit={handleRegister}/>
    );
};

export default RegisterScreen;