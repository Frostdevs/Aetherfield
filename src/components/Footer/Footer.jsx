import React from "react";
import { Link } from "react-router-dom";
import abstract from "../../assets/Footerimage.png"
import Logocont from '../../assets/Logocontainer.png'

const Footer = () => {
  return (
    <div className=" bg-[#FFF546] p-5 w-full flex flex-col gap-5">
      <div className=" flex w-full justify-between">
        <nav className=' flex font-["Radio Canada Big", sans-serif] gap-5 text-base font-medium text-[20px] text-[#66640F]'>
          <Link to="/">Product</Link>
          <Link to="/Journal">Journal</Link>
          <Link to="/Article">About</Link>
          <Link to="/Careers">Careers</Link>
          <Link>Get started</Link>
        </nav>
        <p className=" font-['Source Serif Pro'] text-[20px] text-[#66640F]">© 2025  ·  All rights reserved</p>
      </div>
      <div><img src={abstract} alt="design" className=" w-full h-70"/></div>
      <div><img src={Logocont} alt="logo" className=" w-full h-51"/></div>
    </div>
  );
};

export default Footer;
