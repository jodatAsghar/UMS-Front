import {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode,
} from 'react';
import Cookies from 'js-cookie';

interface AuthContextProps {
    auth: User | null;
    setCookies: (userData: User, expireInDays: number) => void;
    handleLogout: () => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
    children,
}) => {
    const [auth, setCookieData] = useState<User | null>(() => {
        const data = Cookies.get('ums-user-auth');
        return data ? JSON.parse(data) : null;
    });
    const cookieName: string = 'ums-user-auth';

    const setCookies = (userData: User, expireInDays: number) => {
        Cookies.set(cookieName, JSON.stringify(userData), {
            expires: expireInDays,
        });
        setCookieData(userData);
    };

    const handleLogout = () => {
        Cookies.remove(cookieName);
        // Redirect or perform any other logout-related actions
        window.location.href = '/login';
    };

    useEffect(() => {
        const data = Cookies.get(cookieName);
        if (data) {
            const existingCookieData: User | null = JSON.parse(data);
            setCookieData(existingCookieData);
        }
    }, []);

    const value = {
        auth,
        setCookies,
        handleLogout,
    };

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextProps => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
