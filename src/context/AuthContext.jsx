import React, { createContext, useContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    // Restore persistent Google Auth user session from localStorage
    try {
      const savedUser = localStorage.getItem('ecoteam_google_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (err) {
      console.error('Failed to load saved Google user:', err);
    }
  }, []);

  const loginWithGoogleToken = (credentialResponse, onToast) => {
    try {
      if (credentialResponse?.credential) {
        const decoded = jwtDecode(credentialResponse.credential);
        const googleUser = {
          id: decoded.sub,
          name: decoded.name,
          email: decoded.email,
          picture: decoded.picture,
          givenName: decoded.given_name,
          authMethod: 'Google OAuth 2.0',
          loggedInAt: new Date().toISOString()
        };
        setUser(googleUser);
        localStorage.setItem('ecoteam_google_user', JSON.stringify(googleUser));
        setIsAuthModalOpen(false);
        if (onToast) {
          onToast(`🎉 Добро пожаловать, ${googleUser.name}! Регистрация через Google успешно завершена.`);
        }
        return googleUser;
      }
    } catch (err) {
      console.error('Failed to decode Google JWT token:', err);
      if (onToast) {
        onToast('❌ Ошибка авторизации через Google Token.');
      }
    }
  };

  const logout = (onToast) => {
    setUser(null);
    localStorage.removeItem('ecoteam_google_user');
    if (onToast) {
      onToast('👋 Вы успешно вышли из Google аккаунта.');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthModalOpen,
        openAuthModal: () => setIsAuthModalOpen(true),
        closeAuthModal: () => setIsAuthModalOpen(false),
        loginWithGoogleToken,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
