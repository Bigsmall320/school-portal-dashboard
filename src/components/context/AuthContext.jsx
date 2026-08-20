import { createContext, useState, useContext } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem("user");
        return (storedUser && storedUser !== "undefined") ? JSON.parse(storedUser) : null;
    });
    const [accessToken, setAccessToken] = useState(() => localStorage.getItem("accessToken"));

    const updateAuth = (userData, token) => {
        localStorage.setItem("accessToken", token);
        localStorage.setItem("user", JSON.stringify(userData));

        setUser(userData);
        setAccessToken(token);
    }

    const logoutUser = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("user");

        setUser(null);
        setAccessToken(null);
    }

    return(
        <AuthContext.Provider
            value={{
                user,
                accessToken,
                isAuthenticated: !!accessToken,
                logoutUser,
                updateAuth
            }}
        >
            {children}
        </AuthContext.Provider>
    )
};

export const useAuth = () => useContext(AuthContext);