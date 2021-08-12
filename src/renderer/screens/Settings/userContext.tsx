import React, { createContext, useState, useEffect, useContext } from "react";
import { DisplayUserInfo } from "@/renderer/types";

// @ts-ignore: An argument for 'defaultValue' was not provided.
const UserContext = createContext<DisplayUserInfo | undefined>();

const UserProvider: React.FC<{
  children: React.ReactChild;
}> = ({ children }) => {
  const [userInfo, setUserInfo] = useState<DisplayUserInfo>();

  useEffect(() => {
    async function fetchCurrentUser() {
      setUserInfo(await window.electron!.getUserInfo());
    }

    fetchCurrentUser();
  }, []);

  return (
    <UserContext.Provider value={userInfo}>{children}</UserContext.Provider>
  );
};

const useStoredUser = (): DisplayUserInfo | undefined => {
  return useContext(UserContext);
};

export { UserProvider, useStoredUser };
