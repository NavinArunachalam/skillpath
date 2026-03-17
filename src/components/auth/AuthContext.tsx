
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, addUser, getUser } from '@/lib/db';
import { useToast } from '@/hooks/use-toast';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (userData: User) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Check for existing session in localStorage
    const savedUser = localStorage.getItem('skillpath_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const existingUser = await getUser(email);
      if (existingUser && existingUser.password === password) {
        const { password: _, ...userWithoutPassword } = existingUser;
        setUser(userWithoutPassword as User);
        localStorage.setItem('skillpath_user', JSON.stringify(userWithoutPassword));
        toast({
          title: "Welcome back!",
          description: `Logged in as ${existingUser.name}`,
        });
        return true;
      } else {
        toast({
          variant: "destructive",
          title: "Authentication Failed",
          description: "Invalid email or password",
        });
        return false;
      }
    } catch (error) {
      console.error('Login error:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "An unexpected error occurred during login",
      });
      return false;
    }
  };

  const signup = async (userData: User): Promise<boolean> => {
    try {
      const existingUser = await getUser(userData.email);
      if (existingUser) {
        toast({
          variant: "destructive",
          title: "Signup Failed",
          description: "A user with this email already exists",
        });
        return false;
      }

      await addUser(userData);
      const { password: _, ...userWithoutPassword } = userData;
      setUser(userWithoutPassword as User);
      localStorage.setItem('skillpath_user', JSON.stringify(userWithoutPassword));
      
      toast({
        title: "Account Created!",
        description: "Welcome to SkillPath!",
      });
      return true;
    } catch (error) {
      console.error('Signup error:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not create account. Please try again.",
      });
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('skillpath_user');
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    });
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
