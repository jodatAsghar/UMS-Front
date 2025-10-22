import { useEffect, useState } from 'react';
import { HiMenuAlt4 } from 'react-icons/hi';
import { Link, useLocation } from 'react-router-dom';
import { menuItems ,LiProps } from '../../models/Menue/MenuItems';
import { FaSignOutAlt, FaKey } from 'react-icons/fa';

type AdminSidebarProps = {
    permissions: string[];
    handleLogout: () => void;
};

const AdminSidebar = ({ permissions, handleLogout }: AdminSidebarProps) => {
    const location = useLocation();
    const [showModal, setShowModal] = useState<boolean>(false);
    const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
    const [phoneActive, setPhoneActive] = useState<boolean>(
        window.innerWidth < 1100
    );

    const resizeHandler = () => {
        setPhoneActive(window.innerWidth < 1100);
    };

    useEffect(() => {
        window.addEventListener('resize', resizeHandler);

        return () => {
            window.removeEventListener('resize', resizeHandler);
        };
    }, []);

    const hasPermission = (requiredPermissions?: string[]): boolean => {
        if (requiredPermissions && requiredPermissions.length > 0) {
            //check if user has required permission
            return requiredPermissions.some((role) =>
                permissions.includes(role)
            );
        } else {
            //otherwise return true because no permissions are required
            return true;
        }
    };

    const toggleSection = (name: string) => {
        setOpenSections(prev => ({
            ...prev,
            [name]: !prev[name]
        }));
    };

    return (
        <>
            {phoneActive && (
                <button id="hamburger" onClick={() => setShowModal(true)}>
                    <HiMenuAlt4 />
                </button>
            )}

            <aside
                style={
                    phoneActive
                        ? {
                            width: '20rem',
                            height: '100vh',
                            position: 'fixed',
                            top: 0,
                            left: showModal ? '0' : '-20rem',
                            transition: 'all 0.5s',
                        }
                        : {}
                }
            >
                <div id="app-logo-wrapper" >
                    <div id="app-logo" >

                    </div>
                </div>
                {menuItems.map(
                    (module, index) =>
                        hasPermission(module.requiredPermissions) && (
                            <div className="listItems" key={index}>
                                <h5 className='navigation-header' onClick={() => toggleSection(module.name)}>{module.name}</h5>
                                <ul style={{
                                    maxHeight: openSections[module.name] ? 0 : '500px',
                                    overflow: 'hidden',
                                    transition: 'max-height 0.5s ease-in-out',
                                    cursor:'pointer'
                                }} >
                                    {module.links.map(
                                        (link, index) =>
                                            hasPermission(
                                                link.requiredPermissions
                                            ) && (
                                                <Li
                                                    key={index}
                                                    url={link.url}
                                                    location={location}
                                                    Icon={link.Icon}
                                                    text={link.text}
                                                ></Li>
                                            )
                                    )}
                                </ul>
                            </div>
                        )
                )}

                <div className="listItems">
                    <h5>Settings</h5>
                    <ul>
                        {/* <Li
                            url="/admin/profile"
                            text="Profile"
                            Icon={FaUser}
                            location={location}
                        /> */}
                        {/* <li>
                            <Link to="/reset/mypassword" >
                                <FaKey />
                                Reset Password
                            </Link>
                        </li> */}
                        <li>
                            <Link to="" onClick={handleLogout} className='logoutButton' >
                                < FaSignOutAlt />
                                Logout
                            </Link>
                        </li>
                    </ul>
                </div>
                {phoneActive && (
                    <button
                        id="close-sidebar"
                        onClick={() => setShowModal(false)}
                    >
                        Close
                    </button>
                )}
            </aside>
        </>
    );
};

const Li = ({ url, text, location, Icon }: LiProps) => (
    <li
        style={{
            backgroundColor: location?.pathname.includes(url)
                ? '#969594'
                : '',
        }}
    >
        <Link
            to={url}
            style={{
                color: location?.pathname.includes(url)
                    ? '#333c7a'
                    : '#59595c',
            }}
        >
            <Icon />
            {text}
        </Link>
    </li>
);

export default AdminSidebar;
