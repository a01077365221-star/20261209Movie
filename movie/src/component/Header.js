import React from 'react';
import { Link } from 'react-router';
import Nav from './Nav';
import logoImg from '../assets/images/logo-YTS.svg';

function Header() {
  return (
    <>
      <header className="side_header">
        <h1 className="logo">
          <Link to="/">
            <img src={logoImg} alt="YTS.MX" style={{ width: '140px', height: '40px' }} />
          </Link>
        </h1>
        <Nav />
      </header>
    </>
  );
}

export default Header;