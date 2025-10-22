import { useLocation, Outlet, Navigate } from 'react-router-dom';
type RequireAuthProps = {
    isAuthenticated: boolean;
};

const RequireAuth = ({ isAuthenticated }: RequireAuthProps) => {
    const location = useLocation();
    return isAuthenticated ? (
        <Outlet />
    ) : (
        <Navigate to="/login" state={{ from: location }} replace />
    );
};

export default RequireAuth;
