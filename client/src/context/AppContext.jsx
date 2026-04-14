import { createContext, useEffect, useState, useCallback } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

const AppContextProvider = (props) => {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [credit, setCredit] = useState(0);
  const [loading, setLoading] = useState(false);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate();

  // ✅ Correct header format
  const authHeader = {
    headers: { Authorization: `Bearer ${token}` },
  };

  // ✅ Load Credits & User Details
  const loadCreditsData = useCallback(async () => {
    try {
      if (!token) return;

      setLoading(true);

      const { data } = await axios.get(
        `${backendUrl}/api/user/credits`,
        authHeader
      );

      if (data.success) {
        setCredit(data.credits);
        setUser(data.user);
      }
    } catch (error) {
      if (error.response?.status === 401) {
        logout();
        toast.error("Session expired. Please login again.");
      }
    } finally {
      setLoading(false);
    }
  }, [token]);

  // ✅ Generate Image
  const generateImage = useCallback(
    async (prompt) => {
      try {
        setLoading(true);

        const { data } = await axios.post(
          `${backendUrl}/api/image/generate-image`,
          { prompt },
          authHeader
        );

        if (data.success) {
          loadCreditsData();
          return data.resultImage;
        } else {
          toast.error(data.message);
        }
      } catch (error) {
        if (error.response?.status === 401) {
          logout();
          toast.error("Session expired. Login again.");
        }
      } finally {
        setLoading(false);
      }
    },
    [token, loadCreditsData]
  );

  // ✅ Logout
  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  }, []);

  // ✅ Set axios token after login
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      loadCreditsData();
    }
  }, [token]);

  // ✅ Load user on refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  // ✅ Save user to localstorage
  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  const value = {
    user,
    setUser,
    showLogin,
    setShowLogin,
    backendUrl,
    token,
    setToken,
    credit,
    setCredit,
    loadCreditsData,
    logout,
    generateImage,
    loading,
  };

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};

export default AppContextProvider;

