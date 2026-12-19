
import React, { createContext, useEffect, useState } from "react";
import { ApiUrls } from "../webServices/webApi";
import axiosClient from "../webServices/getWay";

export const LoginStatus = createContext();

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
        const response = await axiosClient.get(
          ApiUrls.GET_CURRENT_USER,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUser(response.data);
        setIsAuthenticated(true);
      } catch (error) {
        localStorage.removeItem("accessToken");
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    verifyUser();
  }, []);

  // Login function
  const login = (token, userData,refreshToken) => {
    localStorage.setItem("accessToken", token);
      localStorage.setItem("refreshToken", refreshToken);
    setUser(userData);
    setIsAuthenticated(true);
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken")
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <LoginStatus.Provider
      value={{
        isAuthenticated,
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </LoginStatus.Provider>
  );
}

export default Authentication;
