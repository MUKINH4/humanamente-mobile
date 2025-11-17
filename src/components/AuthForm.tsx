import { useState } from "react";
import { ScrollView, View, TextInput, Text, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Image } from "react-native";
import type { Register, Login } from "../types/Auth";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { AuthNavigation } from "../types/Navigation";

type AuthFormProps = {
    mode: 'login' | 'register';
    onSubmit: (data: Login | Register) => void;
};

const AuthForm = ({ mode, onSubmit }: AuthFormProps) => {

    const navigation = useNavigation<NavigationProp<AuthNavigation>>();

    const [formData, setFormData] = useState<Register>({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (field: keyof Register, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = () => {
        if (mode === 'login') {
            const loginData: Login = {
                email: formData.email,
                password: formData.password,
            };
            onSubmit(loginData);
        } else {
            onSubmit(formData);
        }
    };

    return (
        <KeyboardAvoidingView behavior="padding" style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.centerContainer}>
                    <Image source={require("../../assets/humanamente-logo.png")} style={styles.logo} />
                    <View style={styles.formContainer}>
                        {mode === 'register' && (
                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Usuário</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Digite seu usuário"
                                    placeholderTextColor="#999"
                                    value={formData.username}
                                    onChangeText={(value) => handleChange('username', value)}
                                    autoCapitalize="none"
                                />
                            </View>
                        )}

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Email</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Digite seu email"
                                placeholderTextColor="#999"
                                value={formData.email}
                                onChangeText={(value) => handleChange('email', value)}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Senha</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Digite sua senha"
                                placeholderTextColor="#999"
                                value={formData.password}
                                onChangeText={(value) => handleChange('password', value)}
                                secureTextEntry
                            />
                        </View>

                        {mode === 'register' && (
                            <>
                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Confirmar Senha</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Confirme sua senha"
                                        placeholderTextColor="#999"
                                        value={formData.confirmPassword}
                                        onChangeText={(value) => handleChange('confirmPassword', value)}
                                        secureTextEntry
                                    />
                                </View>
                            </>
                        )}

                        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                            <Text style={styles.buttonText}>
                                {mode === 'login' ? 'Entrar' : 'Cadastrar'}
                            </Text>
                        </TouchableOpacity>
                        {
                            mode === 'login' ? (
                                <Text style={styles.linkText}>Não tem uma conta? 
                                    <TouchableOpacity onPress={() => navigation.navigate('Register')} >
                                        <Text style={styles.linkHighlight}> Cadastre-se</Text>
                                    </TouchableOpacity>
                                </Text>
                            ) : (
                                <Text style={styles.linkText}>Já tem uma conta?
                                    <TouchableOpacity onPress={() => navigation.navigate('Login')} >
                                        <Text style={styles.linkHighlight}> Entre</Text>
                                    </TouchableOpacity>
                                </Text>
                            )
                        }
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    logo: {
        width: 200,
        height: 200,
        alignSelf: 'center',
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    centerContainer: {
        width: '100%',
        maxWidth: 400,
        alignSelf: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: '700',
        color: '#9b59b6',
        textAlign: 'center',
        marginVertical: 20,
    },
    formContainer: {
        padding: 20,
    },
    inputGroup: {
        marginBottom: 16,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
        color: '#fff',
    },
    input: {
        borderWidth: 1,
        borderColor: '#9b59b6',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        backgroundColor: '#1a1a1a',
        color: '#fff',
    },
    button: {
        backgroundColor: '#9b59b6',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 8,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    linkText: {
        color: '#fff',
        marginTop: 16,
        textAlign: 'center',
    },
    linkHighlight: {
        color: '#9b59b6',
        fontWeight: '600',
    },
});

export default AuthForm;