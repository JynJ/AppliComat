// context/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

// Définition des types
type User = {
  id: string;
  email: string;
  nom: string;
  role: 'admin' | 'standard';
};

type AuthContextType = {
  user: User | null;
  session: string | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  isLoading: true,
  signIn: async () => {},
  signOut: async () => {},
});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé à l\'intérieur d\'un AuthProvider');
  }
  return context;
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadSession = async () => {
      try {
        const savedSession = await AsyncStorage.getItem('auth_session');
        const savedUser = await AsyncStorage.getItem('auth_user');
        if (savedSession && savedUser) {
          setSession(savedSession);
          setUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.error('Erreur lors du chargement de la session:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadSession();
  }, []);

  const signIn = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      if (email === 'admin@comat.fr' && password === 'password') {
        const userData: User = {
          id: '1',
          email: 'admin@comat.fr',
          nom: 'Admin',
          role: 'admin'
        };
        const newSession = Math.random().toString(36).substring(2);
        await AsyncStorage.setItem('auth_session', newSession);
        await AsyncStorage.setItem('auth_user', JSON.stringify(userData));
        setUser(userData);
        setSession(newSession);

        // Correction ici
        router.replace('/Dashboard');
      } else if (email === 'user@comat.fr' && password === 'password') {
        const userData: User = {
          id: '2',
          email: 'user@comat.fr',
          nom: 'Utilisateur',
          role: 'standard'
        };
        const newSession = Math.random().toString(36).substring(2);
        await AsyncStorage.setItem('auth_session', newSession);
        await AsyncStorage.setItem('auth_user', JSON.stringify(userData));
        setUser(userData);
        setSession(newSession);

        router.replace('/authenticated/Dashboard');
      } else {
        throw new Error('Email ou mot de passe incorrect');
      }
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    setIsLoading(true);
    try {
      await AsyncStorage.removeItem('auth_session');
      await AsyncStorage.removeItem('auth_user');
      setUser(null);
      setSession(null);
      router.replace('/Login');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider 
      value={{
        user,
        session,
        isLoading,
        signIn,
        signOut
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
