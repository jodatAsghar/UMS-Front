import { useState } from 'react';
import AuthenticationService from '../../services/Auth/AuthenticationService';
import { FaCheckCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import BtnLoader from '../../components/Loaders/BtnLoader';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = (event: any) => {
        event.preventDefault();
        setIsLoading(true);
        setErrorMessage('');
        const request = {
            email: email,
            resetURL: window.location.origin + '/reset/password',
        };
        AuthenticationService.sendResetPasswordLink(request)
            .then(() => {
                setIsSuccess(true);
            })
            .catch((error) => {
                if (error.response?.status == 404) {
                    setErrorMessage(
                        'Sorry! no register user found for provided email address.'
                    );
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
    return (
        <>
            <div className="main-form">
                <div className="screen loginPage">

                    <div className='background-div'>
                        <div className="main-form-content">
                            {!isSuccess ? (
                                <form onSubmit={handleSubmit} autoComplete="off">
                                    <h3>Reset Your Password</h3>
                                    <p>
                                        Please provide email address that you used, when
                                        you signed up for your account.
                                    </p>
                                    {errorMessage && (
                                        <div className="alert alert-danger fade-in">
                                            {errorMessage}
                                        </div>
                                    )}
                                    <label>Username</label>
                                    <input
                                        required
                                        type="email"
                                        name="email"
                                        className="input-control"
                                        placeholder="Email"
                                        id="email"
                                        value={email}
                                        onChange={(event) => {
                                            setEmail(event.target.value);
                                        }}
                                    />
                                    <p>
                                        We will send you email that will allow you to
                                        reset your password.
                                    </p>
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
                                        We have sent you an email invitation containing
                                        a link to reset your password. Kindly check your
                                        inbox and proceed with the password reset.
                                    </p>
                                    <p>
                                        <b>
                                            Link is only valid for 24 hour and will
                                            expire.
                                        </b>
                                    </p>

                                    <button onClick={() => navigate('/login')}>
                                        Back to Login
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

export default ForgotPassword;
