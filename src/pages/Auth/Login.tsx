import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import Cookies from 'js-cookie';

import { FaUser } from 'react-icons/fa6';
import BtnLoader from '../../components/Loaders/BtnLoader';
import AuthenticationService from '../../services/Auth/AuthenticationService';
type LoginProps = {
    setAuthCookies: (data: User, expireInDays: number) => void;
};

const Login = ({ setAuthCookies }: LoginProps) => {
    const navigate = useNavigate();
    const location = useLocation();
    const fromPath = location.state?.from?.pathname || '/';

    const [loginData, setLoginData] = useState({
        email: '',
        password: '',
        rememberMe: false,
    });

    const pathLoad = () => {

        const authData: any = Cookies.get('ums-user-auth');
        const user: User = JSON.parse(authData);

        return '/home';

    }

    const [isLoading, setIsLoading] = useState(false);

    const [errorMessage, setErrorMessage] = useState('');

    const handleInputChange = (event: any) => {
        const { name, value, type, checked } = event.target;
        setLoginData({
            ...loginData,
            [name]: type === 'checkbox' ? checked : value,
        });
    };

    const handleSubmit = (event: any) => {
        event.preventDefault();
        setErrorMessage('');
        setIsLoading(true);
        // console.log('Form data submitted:', loginData);
        AuthenticationService.login(loginData)
            .then((response) => {
                const user: User = response.data;
                setAuthCookies(user, loginData.rememberMe ? 20 : 1);


                // if remember me save token for 20 days else 1 day

            })
            .catch((error) => {
                if (error.response?.status == 401) {
                    setErrorMessage('Invalid username or password.');
                } else if (error.response?.status == 500) {
                    setErrorMessage(
                        'Internal server error, please contact network administrator.'
                    );
                } else {
                    setErrorMessage(
                        'Networ error, please contact network administrator.'
                    );
                }
            })
            .finally(() => {
                setIsLoading(false);
                // navigate( pathLoad(), { replace: true });
            });
    };

    // const transitions = (e: any) => {
    //     document.getElementById('loginContainer').style.transform = 'translateX(-100%)';
    // }

    return (
        <>


            <div id="loginContainer" className="main-form">
                <div className="screen loginPage">

                    <div className='background-div'>

                        <div className="circles-container">

                            <div className="circle pulse"></div>
                            <div className="circle"></div>
                            <div className="circle pulse"></div>
                            <div className="circle"></div>
                            <div className="circle pulse"></div>
                            <div className="circle"></div>
                            <div className="circle pulse"></div>
                            <div className="circle"></div>
                            <div className="circle pulse"></div>
                            <div className="circle"></div>
                            <div className="circle pulse"></div>
                            <div className="circle"></div>
                            <div className="circle pulse"></div>
                            <div className="circle"></div>
                            <div className="circle pulse"></div>
                            <div className="circle"></div>
                            <div className="circle pulse"></div>
                            <div className="circle"></div>
                        </div>
                        <form
                            className="main-form-content"
                            onSubmit={handleSubmit}
                            autoComplete="off"
                        >
                            <h3>Sign In</h3>
                            {errorMessage && (
                                <div className="alert alert-danger fade-in">
                                    {errorMessage}
                                </div>
                            )}

                            <p>Hey enter your details to sign in to your account</p>
                            <input
                                required
                                type="email"
                                name="email"
                                className="input-control"
                                placeholder="&nbsp; Username"
                                id="email"
                                value={loginData.email}
                                onChange={handleInputChange}
                            />
                            {/* <label>Password</label> */}
                            <input
                                required
                                type="password"
                                name="password"
                                className="input-control"
                                placeholder="Password"
                                pattern="^(?=.*\d)(?=.*[A-Z])(?=.*[a-z]).{8,}$"
                                title="At least 8 character, containing at least 1 uppercase, 1 lower case and 1 number."
                                id="password"
                                value={loginData.password}
                                onChange={handleInputChange}
                            />
                            <div className="group-input">
                                <div className='rememberme'>
                                    <input
                                        type="checkbox"
                                        name="rememberMe"
                                        checked={loginData.rememberMe}
                                        onChange={handleInputChange}
                                    />
                                    <label className="otherInfo">Remember me?</label></div>

                                <Link to="/forgot/password" style={{ float: 'right' }}>
                                    <b className="otherInfo">Forgot Password?</b>
                                </Link>
                                <Link to="/register" style={{ float: 'right', marginLeft: '5px' }}>
                                    <b className="otherInfo-register">Register</b>
                                </Link>
                            </div>
                            <div className='button-login-container'>
                                <button disabled={isLoading}>
                                    {isLoading && <BtnLoader />}
                                    Log In
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Login;
