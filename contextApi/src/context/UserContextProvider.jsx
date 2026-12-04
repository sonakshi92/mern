import React from "react";
import UserContext from "./UserContext";

const UserContextProvider = ({ children }) => {
  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
  };
  return (
    <UserContext.Provider value={user}>
      {children}
    </UserContext.Provider>
  );
}