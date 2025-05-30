import React, { useState } from 'react';
import './LoginSignup.css';
import { assets } from "../../assets/asset";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; 
import { useAppContext } from '../../context/AppContext'; // Importing AppContext
import { useNavigate } from 'react-router-dom';


const LoginSignup = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
    });

    const { setToken } = useAppContext(); 
    const navigate = useNavigate(); // ✅ Initialize navigate

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const URL = isLogin
            ? 'http://localhost:4000/api/users/login'
            : 'http://localhost:4000/api/users/register';

        try {
            const payload = isLogin
                ? { email: formData.email, password: formData.password }
                : { name: formData.name, email: formData.email, phone: formData.phone, password: formData.password };

            const res = await axios.post(URL, payload);

            if (res.data.success) {
                if (isLogin) {
                    localStorage.setItem('token', res.data.token);
                    setToken(res.data.token);
                    toast.success('You have successfully logged in!');
                } else {
                    toast.success('Your account has been created successfully!');
                }
                setFormData({ name: '', email: '', phone: '', password: '' });

                // ✅ Redirect to home after success
                navigate('/');
            } else {
                toast.error(res.data.message || 'Something went wrong! Please try again.');
            }

        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Something went wrong! Please try again.');
        }
    };

    
    return (
        <div className='auth-container'>
            <div className='auth-content'>
                <div className='auth-image'>
                    <img src={assets.LoginSide} alt='Login Side Visual' />
                </div>
                <div className='auth-form'>
                    <img src={assets.logo} alt='Logo' className='auth-logo' />
                    <h1>{isLogin ? 'Login to Your Account' : 'Create a New Account'}</h1>

                    <form onSubmit={handleSubmit} className='input-fields'>
                        {!isLogin && (
                            <>
                                <div className='input-group'>
                                    <label>Username</label>
                                    <input
                                        type='text'
                                        name='name'
                                        placeholder='Enter your username'
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className='input-group'>
                                    <label>Phone</label>
                                    <input
                                        type='text'
                                        name='phone'
                                        placeholder='Enter your phone number'
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </>
                        )}

                        <div className='input-group'>
                            <label>Email Address</label>
                            <input
                                type='email'
                                name='email'
                                placeholder='Youraddress@email.com'
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className='input-group password-group'>
                            <label>Password</label>
                            <div className="password-input-wrapper">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name='password'
                                    placeholder='Enter your password'
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                                <span
                                    className="password-toggle-icon"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </span>
                            </div>
                        </div>

                        <button type='submit' className='auth-button'>
                            {isLogin ? 'Login to Continue' : 'Register'}
                        </button>
                    </form>

                    <p>
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <span className='toggle-link' onClick={() => setIsLogin(!isLogin)}>
                            {isLogin ? 'Sign up' : 'Login'}
                        </span>
                    </p>

                    <div className='social-login'>
                        <button className='google-button'>Login with Google</button>
                        <button className='facebook-button'>Login with Facebook</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginSignup;
