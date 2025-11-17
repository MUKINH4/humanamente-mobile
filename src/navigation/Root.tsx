import { Feather, FontAwesome5 } from '@expo/vector-icons';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Image } from "react-native";
import LogoutButton from "../components/LogoutButton";
import HomeScreen from "../screens/Home";
import NewAnalysisScreen from "../screens/NewAnalysis";
import ProfileScreen from "../screens/Profile";
import TaskScreen from "../screens/Tasks";
import EditProfileScreen from '../screens/EditProfile';

const Tabs = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const BottomTabs = () => {
    return (
        <Tabs.Navigator screenOptions={{ 
            headerShown: false, 
            tabBarActiveBackgroundColor: '#8e44ad', 
            tabBarActiveTintColor: '#fff', 
            tabBarInactiveTintColor: '#ccc', 
            tabBarStyle: { 
                backgroundColor: '#000' 
                } 
            }}>
            <Tabs.Screen name="HomeTabs" component={HomeScreen} options={{ 
                title: "Início",
                tabBarIcon: ({color, size}) => <FontAwesome5 name="brain" size={size} color={color} />
                }} />
            <Tabs.Screen name="Profile" component={ProfileScreen} 
            options={{ 
                title: "Perfil",
                tabBarIcon: ({color, size}) => <Feather name="user" size={size} color={color} />
            }}
             
             />
        </Tabs.Navigator>
    )
}

const Home = () => {
    return (
        <Stack.Navigator screenOptions={{ 
            headerRight: () => { return <LogoutButton /> },
            headerStyle: { backgroundColor: '#9b59b6' },
         }}>
            <Stack.Screen name="Home" component={BottomTabs} 
                options={{
                    headerLeft: () => {
                        return <Image source={require("../../assets/humanamente-logo.png")} style={{ width: 80, height: 80 }} />
                    },
                    title: ""
                }}
            />
            <Stack.Screen name="NewAnalysis" component={NewAnalysisScreen} options={{
                title: "Nova análise",
                headerTintColor: '#fff'
            }}/>
            <Stack.Screen name="TaskScreen" component={TaskScreen} options={{
                title: "Tarefas",
                headerTintColor: '#fff'
            }}/>
            <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{
                title: "Editar Perfil",
                headerTintColor: '#fff'
            }}/>
        </Stack.Navigator>
    )

}

export default Home;