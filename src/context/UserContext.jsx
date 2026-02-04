import { createContext, useState } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [usuario, setUsuario] = useState(null);
    const [error, setError] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isNewComment, setIsNewComment] = useState(false);

    return (
        <UserContext.Provider value={{ 
            usuario, 
            setUsuario, 
            isAuthenticated, 
            setIsAuthenticated, 
            error, 
            setError,
            isNewComment, 
            setIsNewComment
        }}>
            {children}
        </UserContext.Provider>
    );
};