import { useState, useEffect } from "react";

export const useUserRole = () => {
  const [role, setRole] = useState<string>("user");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get user role from localStorage or API
    const userRole = localStorage.getItem("userRole") || "user";
    setRole(userRole);
    setLoading(false);
  }, []);

  const updateRole = (newRole: string) => {
    setRole(newRole);
    localStorage.setItem("userRole", newRole);
  };

  return {
    role,
    loading,
    updateRole,
    isAdmin: role === "admin",
    isUser: role === "user",
  };
};
