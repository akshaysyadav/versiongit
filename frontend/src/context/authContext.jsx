import { createContext, useState, useContext, useEffect } from "react";
import { getUserProfile } from "../services/userService";

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");
      
      if (token && userId) {
        try {
          const userProfile = await getUserProfile(userId);
          setCurrentUser(userProfile);
        } catch (error) {
          console.error("Failed to fetch user:", error);
          localStorage.removeItem("token");
          localStorage.removeItem("userId");
          setCurrentUser(null);
        }
      }
      setLoading(false);
    };

    fetchUser();
  }, []);

  const loginContext = (token, userId, userProfile) => {
    localStorage.setItem("token", token);
    localStorage.setItem("userId", userId);
    setCurrentUser(userProfile);
  };

  const logoutContext = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    setCurrentUser,
    loginContext,
    logoutContext,
    loading,
    isAuthenticated: !!currentUser
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
