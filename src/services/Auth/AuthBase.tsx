import { AxiosInstance } from 'axios';
import http from './APISettings';
import Cookies from 'js-cookie';
// import store from '@/store';
// import IAuthResponse from '@/shared/interfaces/IAuthResponse';

class AuthBase {
    public HTTP: AxiosInstance;

    constructor() {
        this.HTTP = http;
        const authData = Cookies.get('ums-user-auth');
        if (authData) {
            const user: User = JSON.parse(authData);
            this.HTTP.defaults.headers.common[
                'Authorization'
            ] = `Bearer ${user?.token}`;
        }
    }
}

export default AuthBase;
