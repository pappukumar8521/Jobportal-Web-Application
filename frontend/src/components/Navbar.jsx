import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../services/auth.service';

const Navbar = () => {
    const navigate = useNavigate();
    const user = AuthService.getCurrentUser();

    const handleLogout = () => {
        AuthService.logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container">
                <Link to="/" className="navbar-brand">JobPortal</Link>
                <div className="navbar-nav">
                    <Link to="/" className="nav-link">Home</Link>
                    {user ? (
                        <>
                            {user.role === 'RECRUITER' ? (
                                <Link to="/recruiter-dashboard" className="nav-link">Recruiter Dashboard</Link>
                            ) : (
                                <Link to="/candidate-dashboard" className="nav-link">My Applications</Link>
                            )}
                            <span className="nav-link">Welcome, {user.name}</span>
                            <button onClick={handleLogout} className="btn-logout">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link">Login</Link>
                            <Link to="/register" className="nav-link">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
