import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type User = {
    name: string;
    email: string;
};

type AuthContextType = {
    user: User | null;
    isLoading: boolean;
    login: (email: string, name: string) => Promise<void>;
    signup: (email: string, name: string) => Promise<void>;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        try {
            const storedUser = await AsyncStorage.getItem('user');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            }
        } catch (e) {
            console.error('Failed to load user', e);
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (email: string, name: string) => {
        // Simulate API call
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));

        const newUser = { email, name };
        setUser(newUser);
        await AsyncStorage.setItem('user', JSON.stringify(newUser));
        setIsLoading(false);
    };

    const signup = async (email: string, name: string) => {
        // Simulate API call
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));

        const newUser = { email, name };
        setUser(newUser);
        await AsyncStorage.setItem('user', JSON.stringify(newUser));
        setIsLoading(false);
    };

    const logout = async () => {
        setIsLoading(true);
        setUser(null);
        await AsyncStorage.removeItem('user');
        setIsLoading(false);
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
