import { useEffect, useState } from 'react';
import ProfilePage from '../../../components/UMS/ProfilePage';
import Cookies from 'js-cookie';
import CRUDServices from '../../../services/UMS/CRUDServices';
import { UsersModel } from '../../../models/UMS/UMSModels';
import Loader from '../../../components/Loaders/Loader';
import '../../../styles/_profile.scss'; // We'll create this CSS file next
import { useNavigate } from 'react-router-dom';




const Profile = () => {

    const navigate = useNavigate();
    const [ready, setReady] = useState(false);
    const authData: any = Cookies.get('ums-user-auth');
    const Service = new CRUDServices("/ums/user");
    const [user, setUser] = useState<UsersModel>();
    const [meetings, setMeetings] = useState([]);
    const [services, setServices] = useState([]);
    const [complaintdialogOpen, setComplaintDialogOpen] = useState(false);

    const handleUpdateProfile = (updatedProfile: any) => {
        console.log('Updated profile:', updatedProfile);
        // Here you would typically make an API call to save the changes
    };

    const getUserData = () => {
        setReady(false);
        const user: User = JSON.parse(authData);
        Service.getById(user.uId)
            .then((response: any) => {
                let result = response.data;
                let arr: UsersModel = result;
                setUser(arr);
                setReady(true);
            })
            .catch((error: any) => {
                console.log(error);
            });

    }

    
    useEffect(() => {
        getUserData();
    }, [])

    return (

        (ready) ?
            <div className="responsive-container">
                <ProfilePage user={user} onUpdateProfile={handleUpdateProfile} />
            </div>
            : <Loader />

    );
};

export default Profile;