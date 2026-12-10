import React from 'react';
import { Link } from 'react-router';

function Nav() {
  return (
    <>
      <nav className="side_nav">
        <ul>
          <li><Link to='/'>home</Link></li>
          <li><Link to='/intro'>intro</Link></li>
          <li><Link to='/api'>api</Link></li>
          <li><Link to='/contact'>contact us</Link></li>
        </ul>
      </nav>
    </>
  );
}

export default Nav;