import React from 'react';
import UnAuthorized from './UnAuthorized';

interface PrivateRouteProps {
    element: React.ReactElement;
    requiredPermissions: string[];
    permissions: string[];
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({
    element,
    requiredPermissions,
    permissions,
}) => {
    const isAuthorized = permissions.some((p) =>
        requiredPermissions.includes(p)
    );

    return isAuthorized ? element : <UnAuthorized />;
};

export default PrivateRoute;
