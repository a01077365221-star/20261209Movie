import React from 'react';
import Nav from './Nav';
import logoImg from '../assets/images/logo-YTS.svg';

function Header() {
  return (
    <>
      <header className="side_header">
        <h1 className="logo">
          <img src={logoImg} alt="YTS.MX" style={{ width: '140px', height: '40px' }} />
        </h1>
        <Nav />
      </header>
    </>
  );
}

export default Header;