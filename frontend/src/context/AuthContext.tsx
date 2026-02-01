import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UserRole = 'customer' | 'vendor' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  companyName?: string;
  gstin?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (userData: SignupData) => Promise<boolean>;
  logout: () => void;
}

interface SignupData {
  role: UserRole;
  name: string;
  email: string;
  password: string;
  companyName?: string;
  gstin?: string;
  couponCode?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user database (In production, this would be in your backend)
const mockUsers: Array<User & { password: string }> = [];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on mount
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
      }
    }
    setIsLoading(false);
  }, []);

  const signup = async (userData: SignupData): Promise<boolean> => {
    try {
      // Check if user already exists
      const existingUser = mockUsers.find(u => u.email === userData.email);
      if (existingUser) {
        throw new Error('User with this email already exists');
      }

      // Create new user
      const newUser: User & { password: string } = {
        id: `USER-${Date.now()}`,
        email: userData.email,
        name: userData.name,
        role: userData.role,
        password: userData.password, // In production, this should be hashed
        ...(userData.role === 'vendor' && {
          companyName: userData.companyName,
          gstin: userData.gstin
        })
      };

      // Store in mock database
      mockUsers.push(newUser);
      
      // Also store in localStorage for persistence across sessions
      const storedUsers = localStorage.getItem('mockUsers');
      const users = storedUsers ? JSON.parse(storedUsers) : [];
      users.push(newUser);
      localStorage.setItem('mockUsers', JSON.stringify(users));

      return true;
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Get users from localStorage (persistent storage)
      const storedUsers = localStorage.getItem('mockUsers');
      const users: Array<User & { password: string }> = storedUsers ? JSON.parse(storedUsers) : [];

      // Find user
      const foundUser = users.find(u => u.email === email && u.password === password);
      
      if (!foundUser) {
        throw new Error('Invalid email or password');
      }

      // Create user object without password
      const { password: _, ...userWithoutPassword } = foundUser;

      // Store auth token and user data
      const token = `TOKEN-${Date.now()}`; // In production, use JWT
      localStorage.setItem('authToken', token);
      localStorage.setItem('userData', JSON.stringify(userWithoutPassword));

      setUser(userWithoutPassword);
      return true;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};