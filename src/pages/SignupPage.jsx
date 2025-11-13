import React, { useState } from 'react';
import {Link} from 'react-router-dom';
import './signup.css';

function Signup () {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        occupation: ''
    });

    const [isSignUp, setIsSignUp] = useState(true);

    const handleChange = (e) => {
        const { name, value} = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isSignUp) {
            if (formData.username && formData.password && formData.occupation) {
                localStorage.setItem('user', JSON.stringify(formData));
                alert('Sign Up Successful!');
                setFormData({
                    username: '',
                    password: '',
                    occupation: ''
                });
            }
            
        }
        else {
            if(formData.username && formData.password) {
                alert('Login Successful!');
                setFormData({
                    username: '',
                    password: '',
                    occupation: ''
                });
            }
        
    }
}

    return (
        <div className="body">
            <h1>Evently</h1>
            <p className='description'>Discover, Plan, Experience.</p>
        <div className='container'>
            <div className='header'>
                <h4>{isSignUp ? 'Sign Up' : 'Login'}</h4>
                <div className='buttons'>
                    <button type='button' className={`toggle-btn ${isSignUp ? 'signup-btn active' : 'signup-btn'}`} onClick= {() => {
                    setIsSignUp(true);
                    handleSubmit(new Event('click')); 
                    }}>Sign Up</button>
                    <button type='button' className={`toggle-btn ${!isSignUp ? 'login-btn active' : 'login-btn'}`} onClick= {() => {
                    setIsSignUp(false);
                    handleSubmit(new Event('click')); 
                    }}>Login</button>
                </div>
            </div>
    
            <div className='inputs'>
                <div className='input'>
                    <input type="text" name='username' value={formData.username} onChange={handleChange} placeholder='Write your full name' className='inputField' />
                </div>
                <div className='input'>
                    <input type="password" name='password' value={formData.password} onChange={handleChange} placeholder={isSignUp ?"Create your password" : "Enter your password"} className='inputField' />
                </div>
                {isSignUp && (
                <div className='input'>
                    <select name="occupation" value={formData.occupation} onChange={handleChange} className='dropdown'>
                        <option value="" disabled>What do you do?</option>
                        <option value="Student">Student</option>
                        <option value="Professional">Professional</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                )}
            </div>
            <div className='submit-container'>
                <button className='submit' onClick={handleSubmit}>{isSignUp ? 'Sign Up' : 'Login'}</button>
            </div>
        </div> 
        </div> 
    );
}


export default Signup;