import React from 'react';

const Navbar = () => {
  return (
    <>
      
      <div>
        <div>
            logo
        </div>
        <div>
         
      <Link to path="/" >Home</Link>
      <Link to="/about">About</Link>
      <Link to="/profile">Profile</Link>

        </div>
      </div>
    </>
  );
}

export default Navbar;
