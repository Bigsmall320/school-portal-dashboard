import { createContext, useState, useEffect, useContext } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [accessToken, setAccessToken] = useState(() => localStorage.getItem("accessToken"));

    const login = (userData, token) => {
        localStorage.setItem("accessToken", token)

        setUser(userData);
        setAccessToken(token);
    }

    const logout = () => {
        localStorage.removeItem("accessToken");

        setUser(null);
        setAccessToken(null);
    }

    return(
        <AuthContext.Provider
            value={{
                user,
                accessToken,
                isAuthenticated: !!accessToken,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    )
};

export const useAuth = () => useContext(AuthContext);