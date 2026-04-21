import React from "react";

const Button = ({ text, word, value }) => {
  return (
    <div>
      <button className='text-[#ffff] bg-[#000000] p-4 font-["Geist Mono", monospace] flex align-middle justify-center gap-2.5 cursor-pointer' style={{padding: value}}>
        <span className=" bg-[#ffff] w-1 h-1 block self-center" style={{display: word}}></span>
        {text}
      </button>
    </div>
  );
};

export default Button;
