import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

const RoleContext = createContext();

export const RoleProvider = ({ children }) => {
  // Initialize from localStorage if available
  const [role, setRoleState] = useState(() => {
    return localStorage.getItem('role') || null;
  });

  // Update localStorage whenever role changes
  useEffect(() => {
    if (role) {
      localStorage.setItem('role', role);
    } else {
      localStorage.removeItem('role');
    }
  }, [role]);

  // Wrap setRole to update both state and localStorage
  const setRole = useCallback((newRole) => {
    setRoleState(newRole);
    if (newRole) {
      localStorage.setItem('role', newRole);
    } else {
      localStorage.removeItem('role');
    }
  }, []);

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => useContext(RoleContext);
