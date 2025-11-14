import { useAuth } from "./AuthContext";

export default function ProtectedRoute({ children }) {
    const { token } = useAuth();

    if (!token) {
        return <div>Autenticando...</div>;
    }

    return children;
}
