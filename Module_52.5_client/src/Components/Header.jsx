import React from 'react';
import { Link } from 'react-router';

const Header = () => {
    return (
        <div style={{ display: 'flex' ,gap: '20px'}}>
            <Link to={'/'}>Home</Link>
            <Link to={'/doctors'}>Doctors</Link>
        </div>
    );
};

export default Header;