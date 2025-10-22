import { useLayoutEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import { FaCheckCircle } from 'react-icons/fa';
import AuthenticationService from '../../services/Auth/AuthenticationService';
import BtnLoader from '../../components/Loaders/BtnLoader';

const ResetPassword = () => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const { token } = useParams();
    const [errorMessage, setErrorMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();
    const handleSubmit = (event: any) => {
        event.preventDefault();
        var request = {
            token: token,
            password: password,
        };
        if (password != confirmPassword) {
            setErrorMessage('Confirm password do not  match.');
            return;
        }
        setErrorMessage('');
        AuthenticationService.resetPassword(request)
            .then(() => {
                setIsSuccess(true);
            })
            .catch((error:any) => {
                if (error.response?.status == 401) {
                    navigate('/expired');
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
            });
    };

    useLayoutEffect(() => {
        if (!token) {
            navigate('/login');
        } else {
            AuthenticationService.validateResetToken(token)
                .then(() => { })
                .catch((error:any) => {
                    if (error.response?.status == 401) {
                        navigate('/expired');
                    } else if (error.response?.status == 500) {
                        setErrorMessage(
                            'Internal server error, please contact network administrator.'
                        );
                    } else {
                        setErrorMessage(
                            'Networ error, please contact network administrator.'
                        );
                    }
                });
        }
    }, []);

    return (
        <>

            <div id="loginContainer" className="main-form">
                <div className="screen loginPage">
                    <div className='background-div'>
                        <div className="main-form-content">
                            {!isSuccess ? (
                                <form onSubmit={handleSubmit}>
                                    <h3>Reset Your Password</h3>
                                    {errorMessage && (
                                        <div className="alert alert-danger fade-in">
                                            {errorMessage}
                                        </div>
                                    )}
                                    <label>Password</label>
                                    <input
                                        required
                                        pattern="^(?=.*\d)(?=.*[A-Z])(?=.*[a-z]).{8,}$"
                                        title="At least 8 character, containing at least 1 uppercase, 1 lower case and 1 number."
                                        type="password"
                                        name="password"
                                        className="input-control"
                                        placeholder="Password"
                                        id="password"
                                        value={password}
                                        onChange={(event) => {
                                            setPassword(event.target.value);
                                        }}
                                    />
                                    <label>Confirm Password</label>
                                    <input
                                        required
                                        pattern="^(?=.*\d)(?=.*[A-Z])(?=.*[a-z]).{8,}$"
                                        title="At least 8 character, containing at least 1 uppercase, 1 lower case and 1 number."
                                        type="password"
                                        name="confirmPassword"
                                        className="input-control"
                                        placeholder="Confirm Password"
                                        id="confirmPassword"
                                        value={confirmPassword}
                                        onChange={(event) => {
                                            setConfirmPassword(event.target.value);
                                        }}
                                    />

                                    <button disabled={isLoading}>
                                        {isLoading && <BtnLoader />}Reset Password
                                    </button>
                                </form>
                            ) : (
                                <div className="success-container fade-in">
                                    <h3>
                                        <FaCheckCircle />
                                    </h3>
                                    <p>
                                        Congragulation! You have successfully changed
                                        your password now you can login to portal.
                                    </p>
                                    <p>
                                        <b>
                                            If you still face any issue, please contact
                                            system administrator.
                                        </b>
                                    </p>

                                    <button onClick={() => navigate('/login')}>
                                        Login
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
};

export default ResetPassword;
