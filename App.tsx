import { StyleSheet, View } from 'react-native';
import RegisterScreen from './src/screens/Register';
import { Register } from './src/types/Auth';
import LoginScreen from './src/screens/Login';
import { AuthProvider } from './src/context/AuthContext';
import { NavigationContainer } from '@react-navigation/native';
import Index from './src/navigation';

export default function App() {

  return (
    <AuthProvider>
      <NavigationContainer>
        <Index />
      </NavigationContainer>
    </AuthProvider>
  );
}