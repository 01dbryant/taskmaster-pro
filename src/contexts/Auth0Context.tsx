import React, { createContext, useContext, ReactNode } from 'react';
import { useAuth0 as useAuth0Hook } from '@auth0/auth0-react';
import { User, Auth0Context } from '../types';

interface Auth0ContextProviderProps {
  children: ReactNode;
}

const Auth0ContextObj = createContext<Auth0Context | undefined>(undefined);

export const Auth0Provider: React.FC<Auth0ContextProviderProps> = ({ children }) => {
  const { user, isLoading, isAuthenticated, loginWithRedirect, logout, getAccessTokenSilently } = useAuth0Hook();

  const getAccessToken = async (): Promise<string> => {
    try {
      const token = await getAccessTokenSilently();
      return token;
    } catch (error) {
      console.error('Failed to get access token:', error);
      throw error;
    }
  };

  const value: Auth0Context = {
    user: user as User | null,
    isLoading,
    isAuthenticated,
    loginWithRedirect,
    logout: () => logout({ logoutParams: { returnTo: window.location.origin } }),
    getAccessToken,
  };

  return <Auth0ContextObj.Provider value={value}>{children}</Auth0ContextObj.Provider>;
};

export const useAuth0Context = (): Auth0Context => {
  const context = useContext(Auth0ContextObj);
  if (context === undefined) {
    throw new Error('useAuth0Context must be used within an Auth0Provider');
  }
  return context;
};
