// import { createContext, useContext, useEffect, useState } from "react";
// import { exchangeCodeForToken, getUserInfo } from "./authService";

// const AuthContext = createContext();

// export function AuthProvider({ children }) {
//     const [user, setUser] = useState(null);
//     const [token, setToken] = useState(null);

//     useEffect(() => {
//         const storedToken = sessionStorage.getItem("access_token");
//         if (storedToken) {
//             setToken(storedToken);
//             getUserInfo(storedToken).then(setUser);
//         }
//     }, []);

//     const login = async (code) => {
//         const { access_token } = await exchangeCodeForToken(code);
//         sessionStorage.setItem("access_token", access_token);
//         setToken(access_token);
//         const userInfo = await getUserInfo(access_token);
//         setUser(userInfo);
//     };

//     const logout = () => {
//         sessionStorage.removeItem("access_token");
//         setUser(null);
//         setToken(null);
//     };

//     return (
//         <AuthContext.Provider value={{ user, token, login, logout }}>
//             {children}
//         </AuthContext.Provider>
//     );
// }

// export const useAuth = () => useContext(AuthContext);

import { createContext, useContext, useEffect, useState } from "react";
import { exchangeCodeForToken, getUserInfo, redirectToLogin } from "./authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);

    useEffect(() => {
        async function authenticate() {
            const storedToken = sessionStorage.getItem("access_token");
            const urlParams = new URLSearchParams(window.location.search);
            const code = urlParams.get("code");

            if (storedToken) {
                setToken(storedToken);
                const userInfo = await getUserInfo(storedToken);
                setUser(userInfo);
                return;
            }

            if (code) {
                const { access_token } = await exchangeCodeForToken(code);
                sessionStorage.setItem("access_token", access_token);
                setToken(access_token);

                const userInfo = await getUserInfo(access_token);
                setUser(userInfo);

                // remove ?code da URL sem recarregar
                window.history.replaceState({}, "", "/");
                return;
            }

            // Nenhum token e nenhum code → manda pro Auth Server
            redirectToLogin();
        }

        authenticate();
    }, []);

    const logout = () => {
        sessionStorage.removeItem("access_token");
        setUser(null);
        setToken(null);
        redirectToLogin();
    };

    return (
        <AuthContext.Provider value={{ user, token, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);

