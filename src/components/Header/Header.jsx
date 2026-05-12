import React from "react";
import logo from "../../assets/Logo.png";
import { Link } from "react-router-dom";

const Header = () => {
  
  return (
    <div 
      className=" flex w-full justify-between  p-5 fixed top-0  z-50 "
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.001)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)'
      }}
    >
      <div>
        <img src={logo} alt="logo" />
      </div>
      <ul className=' flex font-["Radio Canada Big", sans-serif] gap-5 text-base '>
        <Link to="/">Product</Link>
        <Link to="/Journal">Journal</Link>
        <Link to="/About">About</Link>
        <Link to="/Careers">Careers</Link>
        <Link className=" flex align-middle gap-1 justify-center">
          Get started{" "}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="lucide lucide-arrow-right-icon lucide-arrow-right self-center"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </Link>
      </ul>
    </div>
  );
};

export default Header;
