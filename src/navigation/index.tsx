import { useAuth } from "../hooks/useAuth";
import Auth from "./Auth";
import Home from "./Root";


const Index = () => {
    const { isAuthenticated } = useAuth();
    return (
        isAuthenticated ? <Home /> : <Auth /> 
    )
}

export default Index;