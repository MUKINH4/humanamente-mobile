import { Alert, StyleSheet, Text, TouchableOpacity } from "react-native";
import { useAuth } from "../hooks/useAuth";

const LogoutButton = () => {
    const { logout } = useAuth();

    const handleLogout = async () => {
        try {
            Alert.alert(
                "Confirmação de Logout",
                "Você tem certeza que deseja sair?",
                [
                    {
                        text: "Cancelar", style: "cancel"
                    },
                    {
                        text: "Sair",
                        onPress: async () => {
                            try {
                                await logout();
                            } catch (error) {
                                console.error('Erro ao fazer logout:', error);
                            }
                        }
                    }
                ]
            );
        } catch (error) {
            console.error('Erro ao fazer logout:', error);
        }
    };
  
    return (
        <TouchableOpacity style={styles.button} onPress={handleLogout}>
            <Text style={styles.buttonText}>Sair</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        backgroundColor: '#e74c3c',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 4,
        marginRight: 16
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default LogoutButton;