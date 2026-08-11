import { createContext, useState } from "react";
import { loginUser, registerUser } from "../api/authApi";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

const getInitialState = () => {
    const savedToken = localStorage.getItem("civiq_token");
    const savedUser = localStorage.getItem("civiq_user");
    return {
        user: savedUser ? JSON.parse(savedUser) : null,
        token: savedToken || null,
        loading: false
    };
};

export const AuthProvider = ({ children }) => {

    const [authState, setAuthState] = useState(getInitialState);

    const login = async (credentials) => {
        const response = await loginUser(credentials);
        const { token, email, role } = response;

        localStorage.setItem("civiq_token", token);
        localStorage.setItem("civiq_user", JSON.stringify({ email, role }));

        setAuthState({
            user: { email, role },
            token: token,
            loading: false
        });

        return role;
    };

    const register = async (data) => {
        return await registerUser(data);
    };

    const logout = () => {
        localStorage.removeItem("civiq_token");
        localStorage.removeItem("civiq_user");
        setAuthState({
            user: null,
            token: null,
            loading: false
        });
    };

    return (
        <AuthContext.Provider value={{
            user: authState.user,
            token: authState.token,
            loading: authState.loading,
            login,
            register,
            logout,
            isAuthenticated: !!authState.token
        }}>
            {children}
        </AuthContext.Provider>
    );
};