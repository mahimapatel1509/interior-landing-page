import { createContext, useEffect, useState } from "react";
import { ApiUrls } from "../webServices/webApi";
import axiosClient from "../webServices/getWay";
import { toast } from "react-toastify";

export const AuthContext = createContext();

function Authentication({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check existing token when website loads
  useEffect(() => {
    const verifyUser = async () => {
      const token = localStorage.getItem("accessToken");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await axiosClient.get(ApiUrls.GET_CURRENT_USER);

        setUser(response.data);
        setIsAuthenticated(true);
      } catch (error) {
        console.error("authentication error", error);
        const status = error.response?.status;

        if (status === 401 || status === 403) {
          localStorage.removeItem("refreshToken");
          localStorage.removeItem("accessToken");
        }

        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    verifyUser();
  }, []);

  // Login function
  const login = (accessToken, userData, refreshToken) => {
    if (!accessToken) return;
    localStorage.setItem("accessToken", accessToken);

    if (refreshToken) {
      localStorage.setItem("refreshToken", refreshToken);
    } else {
      localStorage.removeItem("refreshToken");
    }
    setUser(userData);
    setIsAuthenticated(true);
    setLoading(false);
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setUser(null);
    setIsAuthenticated(false);
    setLoading(false);
    toast.warn("User Have Logged Out")
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default Authentication;
