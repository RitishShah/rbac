import { createContext, useContext, useState, type ReactNode } from "react";

interface Role { id: number; name: string; createdAt: string; updatedAt: string; }

interface UserRole { userId: number; roleId: number; role: Role; }

interface UserData { id: number; name: string; email: string; createdAt: string; updatedAt: string; userrole: UserRole[]; paths: string[] }

interface AuthContextType {
    token: string | null;
    userData: UserData | null;
    login: (token: string, userData: UserData) => void;
    logout: () => void;
    isLoggedIn: boolean;
}

interface AuthProviderProps { children: ReactNode; }

const AuthContext = createContext<AuthContextType | null>(null);

const AuthProvider = ({ children }: AuthProviderProps) => {
    const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
    const savedUser: string | null = localStorage.getItem('userData');
    const [userData, setUserData] = useState<UserData | null>(savedUser ? JSON.parse(savedUser) : null);

    const login = (newToken: string, newUserData: UserData) => {
        setToken(newToken);
        setUserData(newUserData);

        localStorage.setItem('token', newToken);
        localStorage.setItem('userData', JSON.stringify(newUserData));
    };

    const logout = () => {
        setToken(null);
        setUserData(null);
        localStorage.removeItem('token');
        localStorage.removeItem('userData');
    };

    const isLoggedIn = !!token;

    return (
        <AuthContext.Provider value={{ token, userData, login, logout, isLoggedIn }}>
            {children}
        </AuthContext.Provider>
    )
};

export default AuthProvider;
export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    return context;
};