import React from 'react';
import ContextApi from './ContextApi';

const UserContextProvider = ({ children }) => {
    const [user, setUser] = React.useState(null)
    return (
        <ContextApi.Provider value={{ user, setUser }}>
            {children}
        </ContextApi.Provider>
    )
}