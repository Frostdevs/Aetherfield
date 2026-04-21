import React from 'react'

const Journalcard = ({journalimg, title, Details, time, bottom}) => {
  return (
    <div className=' flex py-6 gap-4 border-t border-t-[#DBE0EC] font-["Radio Canada Big"] ' style={
        {borderBottom: bottom}
    }>
        <img src={journalimg} alt="journal image" />
        <div>
            <h4 className="font-['Radio Canada Big', serif] font-medium text-[20px]" >{title}</h4>
            <p className=' text-[#6C6C6C] font-["Geist Mono", monospace]'>{Details} . {time} </p>
        </div>
    </div>
  )
}

export default Journalcard