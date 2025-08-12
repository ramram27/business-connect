"use client";
import React, { createContext, useState, useContext } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [userType, setUserType] = useState(null);
  const [formData, setFormData] = useState({});
  const [buyerProfile, setBuyerProfile] = useState(null);
  const [matchedBuyer, setMatchedBuyer] = useState(null);
  const [dealStage, setDealStage] = useState(null);

  return (
    <AppContext.Provider
      value={{
        userType,
        setUserType,
        formData,
        setFormData,
        buyerProfile,
        setBuyerProfile,
        matchedBuyer,
        setMatchedBuyer,
        dealStage,
        setDealStage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);
