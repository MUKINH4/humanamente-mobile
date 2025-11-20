import { useCallback, useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { getUser } from "../services/user";
import { User } from "../types/User";
import { EvilIcons, Ionicons } from "@expo/vector-icons";
import { NavigationProp, useFocusEffect, useNavigation } from "@react-navigation/native";
import { ProfileNavigation } from "../types/Navigation";

const ProfileScreen = () => {

    const [user, setUser] = useState<User>();

    const roleLabel = (role: string) => {
        switch(role) {
            case 'ADMIN':
                return 'Administrador';
            case 'USER':
                return 'Usuário';
            default:
                return 'Desconhecido';
        }
    }

    const fetchData = async () => {
        try {
            let response = await getUser();
            response.role = roleLabel(response.role);
            console.log(response);
            setUser(response);
        } catch (e: any) {
            Alert.alert('Erro ao buscar dados do usuário:', e.message);
        };
    };

    useFocusEffect(
        useCallback(() => { 
            fetchData();
        }, [])
    );
    const navigation = useNavigation<NavigationProp<ProfileNavigation>>();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatarContainer}>
                    <Ionicons name="person-circle" size={100} color="#9b59b6" />
                </View>
                <Text style={styles.username}>{user?.username}</Text>
            </View>

            <View style={styles.infoContainer}>
                <View style={styles.infoCard}>
                    <View style={styles.infoRow}>
                        <Ionicons name="mail" size={20} color="#9b59b6" />
                        <View style={styles.infoText}>
                            <Text style={styles.infoLabel}>Email</Text>
                            <Text style={styles.infoValue}>{user?.email}</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.infoCard}>
                    <View style={styles.infoRow}>
                        <Ionicons name="shield-checkmark" size={20} color="#9b59b6" />
                        <View style={styles.infoText}>
                            <Text style={styles.infoLabel}>Função</Text>
                            <Text style={styles.infoValue}>{user?.role}</Text>
                        </View>
                    </View>
                </View>
            </View>
            <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingHorizontal: 20 }}>
                <View style={{ backgroundColor: '#6454f7ff', borderRadius: 8, padding: 10 }} >
                    <TouchableOpacity onPress={() => navigation.navigate("EditProfile", { username: user?.username ?? '', email: user?.email ?? '' })} style={{flexDirection:'row', alignItems:'center', gap: 6}}>
                        <EvilIcons name="pencil" size={24} color="#fff" />
                        <Text style={{ color: '#fff' }}>Editar Perfil</Text>
                    </TouchableOpacity>
                </View>
                <View style={{ backgroundColor: '#ff4747ff', borderRadius: 8, padding: 10 }} >
                    <TouchableOpacity style={{flexDirection:'row', alignItems:'center', gap: 6}}>
                        <EvilIcons name="trash" size={24} color="#fff" />
                        <Text style={{ color: '#fff' }}>Excluir</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        paddingTop: 40,
    },
    header: {
        alignItems: 'center',
        paddingVertical: 32,
        borderBottomWidth: 1,
        borderBottomColor: '#9b59b6',
        marginBottom: 24,
    },
    avatarContainer: {
        marginBottom: 16,
    },
    username: {
        fontSize: 28,
        fontWeight: '700',
        color: '#fff',
    },
    infoContainer: {
        paddingHorizontal: 20,
    },
    infoCard: {
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#9b59b6',
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    infoText: {
        flex: 1,
    },
    infoLabel: {
        fontSize: 12,
        color: '#999',
        marginBottom: 4,
        textTransform: 'uppercase',
        fontWeight: '600',
    },
    infoValue: {
        fontSize: 16,
        color: '#fff',
        fontWeight: '500',
    },
});

export default ProfileScreen;