import { Outlet , useLocation, matchPath} from 'react-router-dom';

import { Suspense } from 'react';
// import Loader from './Loader';
// import userImg from '../assets/userpic.png';
import "../../styles/_overall.scss"
import AdminSidebar from './AdminSidebar';
import Loader from '../Loaders/Loader';

// import { menuItems } from '../models/MenuItems';
// import "../styles/headingSlider.scss";


type LayoutSideProps = {
    permissions: string[];
    handleLogout: () => void;
};

const LayoutSide = ({ permissions, handleLogout }: LayoutSideProps) => {

    const location = useLocation();



    return (
        <div className="admin-container">
            <AdminSidebar
                permissions={permissions}
                handleLogout={handleLogout}
            />
            <main className="main-container">

                <div className="bar">
                </div>
                <div className="overall-header">
                    <h2>DAR Engineering</h2>
                    {/* <p>Power By DAR ALRIYADH</p> */}
                </div>
                <Suspense fallback={<Loader />}>
                    <div className="outlet"><Outlet /></div>
                </Suspense>
            </main>
        </div>
    );
};

export default LayoutSide;
