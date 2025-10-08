import React from 'react';
import logo from '../../assets/logo.png'
import { useLocation } from 'react-router';

const Header = () => {

    const location =useLocation();
    const isActive = (path) => {
        if(path === '/'){
            return location.pathname === path ? 'active':  '' ;    
    }
    return location.pathname.startsWith(path) ? 'active':  '' ; 

    return (
        <div>
            
        </div>
    );
};

export default Header;