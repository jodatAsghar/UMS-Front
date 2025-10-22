// import { useState } from 'react'

import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout/LayoutSide';

// import LayoutWeb from './components/Layout/LayoutWeb';
// import SpecialistLayoutWeb from './components/Layout/SpecialistLayoutWeb';
// import ManagerLayoutWeb from './components/Layout/ManagerLayoutWeb';

import LandingPage from './pages/LandingPage';

import LinkExpired from './components/Auth/LinkExpired';
import PrivateRoute from './components/Auth/PrivateRoute';
import RequireAuth from './components/Auth/RequireAuth';
import UnAuthorized from './components/Auth/UnAuthorized';
import { useAuth } from './hooks/useAuth';
// import { Permissions } from './models/Constants';
import ForgotPassword from './pages/Auth/ForgotPassword';
import Login from './pages/Auth/Login';
import ResetPassword from './pages/Auth/ResetPassword';
import { Permissions } from './models/Helper/ConfigConstants';
import Register from './pages/Auth/Register';

const NotFound = lazy(() => import('./components/Auth/NotFound'));

// User
const UserTableContainer = lazy(() => import('./pages/UMS/User/Container'));
const InsetUpdateUser = lazy(() => import('./pages/UMS/User/InsetUpdate'));
const Profile = lazy(() => import('./pages/UMS/User/Profile'));

// Group
const GroupContainer = lazy(() => import('./pages/UMS/GroupContainer'));
const InsetUpdateGroup = lazy(() => import('./pages/UMS/InsetUpdateGroup'));
// Department 
const DepartmentContainer = lazy(() => import('./pages/UMS/Department/Container'));
const InsetUpdateDepartment = lazy(() => import('./pages/UMS/Department/InsetUpdate'));





export default function App() {
    const { auth, handleLogout, setCookies } = useAuth();
    const isAuthenticated = auth ? true : false;
    const land = () => {
        let roleList: any = auth?.role;
        console.log(roleList)
        if (roleList.indexOf("SuperAdmin") > -1){
            return <Navigate to="/ums/user" />
        }
    }

    return (
        <Routes>
            <Route
                path="/login"
                element={
                    !isAuthenticated ? (
                        <Login setAuthCookies={setCookies} />
                    ) : (
                        land()
                    )
                }
            ></Route>
            <Route
                path="/"
                element={
                    !isAuthenticated ? (
                        <Login setAuthCookies={setCookies} />
                    ) : (
                        land()
                    )
                }
            ></Route>


            <Route
                path="/register"
                element={
                    !isAuthenticated ? (
                        <Register />
                    ) : (
                        <Navigate to="/" replace />
                    )
                }
            ></Route>

            <Route
                path="/forgot/password"
                element={
                    !isAuthenticated ? (
                        <ForgotPassword />
                    ) : (
                        <Navigate to="/" replace />
                    )
                }
            ></Route>

            <Route
                path="/reset/password/:token"
                element={
                    !isAuthenticated ? (
                        <ResetPassword />
                    ) : (
                        <Navigate to="/" replace />
                    )
                }
            ></Route>

            <Route path="/expired" element={<LinkExpired />} />

            <Route element={<RequireAuth isAuthenticated={auth ? true : false} />}  >
                <Route
                    path="/ums"
                    element={
                        <Layout
                            permissions={auth?.permissions ?? []}
                            handleLogout={handleLogout}
                        ></Layout>
                    }
                >

                    <Route
                        path="/ums/user"
                        element={
                            <PrivateRoute
                                permissions={auth?.permissions ?? []}
                                requiredPermissions={[Permissions.All]}
                                element={<UserTableContainer />}
                            />
                        }
                    />

                    <Route
                        path="/ums/user/:id"
                        element={
                            <PrivateRoute
                                permissions={auth?.permissions ?? []}
                                requiredPermissions={[
                                    Permissions.All,
                                ]}
                                element={<InsetUpdateUser />}
                            />
                        }
                    />

                    <Route
                        path="/ums/group"
                        element={
                            <PrivateRoute
                                permissions={auth?.permissions ?? []}
                                requiredPermissions={[Permissions.All]}
                                element={<GroupContainer />}
                            />
                        }
                    />

                    <Route
                        path="/ums/profile"
                        element={
                            <PrivateRoute
                                permissions={auth?.permissions ?? []}
                                requiredPermissions={[Permissions.All]}
                                element={<Profile />}
                            />
                        }
                    />

                    <Route
                        path="/ums/group/:id"
                        element={
                            <PrivateRoute
                                permissions={auth?.permissions ?? []}
                                requiredPermissions={[
                                    Permissions.All,
                                ]}
                                element={<InsetUpdateGroup />}
                            />
                        }
                    />
{/* 
                    <Route
                        path="/ums/profile"
                        element={
                            <PrivateRoute
                                permissions={auth?.permissions ?? []}
                                requiredPermissions={[Permissions.All]}
                                element={<Profile />}
                            />
                        }
                    /> */}

                    <Route
                        path="/ums/dept"
                        element={
                            <PrivateRoute
                                permissions={auth?.permissions ?? []}
                                requiredPermissions={[Permissions.All]}
                                element={<DepartmentContainer />}
                            />
                        }
                    />

                    <Route
                        path="/ums/dept/:id"
                        element={
                            <PrivateRoute
                                permissions={auth?.permissions ?? []}
                                requiredPermissions={[
                                    Permissions.All,
                                ]}
                                element={<InsetUpdateDepartment />}
                            />
                        }
                    />

                    <Route
                        path="/ums/group/:id"
                        element={
                            <PrivateRoute
                                permissions={auth?.permissions ?? []}
                                requiredPermissions={[
                                    Permissions.All,
                                ]}
                                element={<InsetUpdateGroup />}
                            />
                        }
                    />
                    <Route path="*" element={<NotFound />} />
                    <Route path="unauthorized" element={<UnAuthorized />} />
                </Route>
            </Route>
        </Routes>
    )
}

