import { IconType } from 'react-icons';
import { FaRegPlayCircle, FaRegCheckCircle, FaRegUser, FaTasks, FaGamepad, FaStopwatch, FaBullseye, FaRegHandshake, FaFlask, FaUserCircle, FaHome, FaBell, FaUsers, FaFolderOpen, FaRegistered, FaMapMarked, FaNetworkWired, FaUser, FaUsersCog, FaBuilding, FaCircle, FaDatabase, FaSquare, FaDotCircle, FaCar, FaExclamationTriangle, FaHeart, FaSwimmingPool, FaComment } from 'react-icons/fa';
import { FaChartPie, FaChartSimple, FaFileContract, FaGaugeHigh, FaGear, FaGears, FaScrewdriverWrench } from 'react-icons/fa6';
import { TbNotes } from 'react-icons/tb';
import { RiCoupon3Fill, RiDashboardFill } from 'react-icons/ri';
import { MdOutlineSupport } from 'react-icons/md';
import { Location } from 'react-router-dom';
import { Permissions } from '../Helper/ConfigConstants';
// import { Dashboard } from '@mui/icons-material';

export interface LiProps {
    url: string;
    text: string;
    requiredPermissions?: string[];
    Icon: IconType;
    location?: Location;
}

export interface Module {
    name: string;
    requiredPermissions?: string[];
    url?: string;
    links: LiProps[];
}

export const menuItems: Module[] = [

  
    {
        name: 'Admin Services',
        requiredPermissions: [Permissions.All],
        url: '/',
        links: [

            {
                url: '/ums/profile',
                text: 'Profile',
                Icon: FaUserCircle,
                requiredPermissions: [Permissions.All],
            },
            {
                url: '/ums/user',
                text: 'Users',
                Icon: FaUser,
                requiredPermissions: [Permissions.All],
            },
            {
                url: '/ums/group',
                text: 'Groups & Permissions',
                Icon: FaNetworkWired,
                requiredPermissions: [Permissions.All]
            },
            {
                url: '/ums/dept',
                text: 'Department',
                Icon: FaUsersCog,
                requiredPermissions: [Permissions.All]
            },
        ],
    },
   
];
