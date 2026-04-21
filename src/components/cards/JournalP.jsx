import React from "react";

const JournalP = ({ journalimg, role, detail, time, description }) => {
  return (
    <div>
      <div>
        <img src={journalimg} alt="" />
      </div>
      <div className="mt-5 mb-6">
        <h3 className="font-['Radio Canada Big', serif] font-medium text-[20px]">
          {role}
        </h3>
        <p className=' text-[#6C6C6C] font-["Geist Mono", monospace]'>
          {detail} . {time}{" "}
        </p>
      </div>
      <p className='font-["Source Serif Pro"] text-[20px]'>{description}</p>
    </div>
  );
};

export default JournalP;
