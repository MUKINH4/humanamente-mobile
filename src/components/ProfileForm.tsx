import { useState } from "react";
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { User } from "../types/User";

type ProfileFormProps = {
    user: Omit<User, 'role'>;
    onSubmit: (data: Omit<User, 'role'>) => void;
};

const ProfileForm = ({ user, onSubmit }: ProfileFormProps) => {

    const [formData, setFormData] = useState<Omit<User, 'role'>>({
        username: user.username,
        email: user.email
    });

    const handleChange = (field: keyof Omit<User, 'role'>, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = () => {
        onSubmit(formData);
    };

    return (
        <KeyboardAvoidingView behavior="padding" style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.centerContainer}>
                    <Text style={styles.title}>Editar Perfil</Text>
                    <View style={styles.formContainer}>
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
                        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                            <Text style={styles.buttonText}>Salvar</Text>
                        </TouchableOpacity>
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
});

export default ProfileForm;