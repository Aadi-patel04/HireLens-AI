import { useContext } from "react";
import { AuthContext } from "../auth.context.jsx";
import { login, logout, register } from "../services/auth.api.js";
import { useEffect } from "react";
import { getMe } from "../services/auth.api.js";

export const useAuth = () => {

    const context = useContext(AuthContext);
    const { user, setUser, loading, setLoading } = context;


    const handleLogin = async (email, password) => {

        setLoading(true);

        try {
            console.log("Attempting to login with email:", email);
            const data = await login(email, password)

            setUser(data.user);
        }
        catch (error) {
            console.error("Error during login:", error);
        }
        finally {
            setLoading(false);
        }

    };

    const handleRegister = async (username, email, password) => {
        try {
            console.log("Attempting to register with username:", username, "email:", email);
            const data = await register(username, email, password);

            setUser(data.user);
        }
        catch (error) {
            console.error("Error during register:", error);
        }
        finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {

        try {
            console.log("Attempting to logout");
            const data = await logout();

            setUser(null);
        }
        catch (error) {
            console.error("Error during login:", error);
        }
        finally {
            setLoading(false);
        }

    };

    useEffect(() => {

        const getAndSetUser = async () => {

            try {

                const data = await getMe();
                setUser(data.user);
            } catch (error) {
                console.error("Error during getMe:", error);
            } finally {
                setLoading(false);
            }

        };

        getAndSetUser();

    }, []);

    return {
        user,
        loading,
        handleLogin,
        handleRegister,
        handleLogout
    };
}

export default useAuth;