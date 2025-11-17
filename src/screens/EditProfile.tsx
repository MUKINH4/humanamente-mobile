import { NavigationProp, RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import ProfileForm from "../components/ProfileForm";
import { User } from "../types/User";
import { updateUser } from "../services/user";
import { Alert } from "react-native";
import { ProfileNavigation } from "../types/Navigation";

const EditProfileScreen = () => {

    const route = useRoute<RouteProp<{ EditProfile: Omit<User, 'role'> }, 'EditProfile'>>();

    const user = route.params;

    const navigation = useNavigation<NavigationProp<ProfileNavigation, 'EditProfile'>>();
    
    const handleSubmit = async (data: Omit<User, 'role'>) => {
        try {
            await updateUser(data);
            Alert.alert('Sucesso', 'Perfil atualizado com sucesso!');
            navigation.goBack();
        } catch (error) {
            console.error('Erro ao atualizar perfil:', error);
            Alert.alert('Erro', 'Não foi possível atualizar o perfil. Tente novamente mais tarde.');
        }
    };

    return <ProfileForm user={{...user}} onSubmit={handleSubmit} />
};

export default EditProfileScreen;