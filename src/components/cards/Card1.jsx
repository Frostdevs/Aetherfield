import React from 'react'

const Card1 = ({icon, para, heading, color}) => {
  return (
    <div className=' p-10 rounded-2xl flex-1' style={{backgroundColor: color}}>
      <img src={icon}alt="" />
        <div className=' mt-6'>
        <h4 className=' font-["Radio Canada Big", sans-serif] text-[20px] font-medium'>{heading}</h4>
        <p className=' font-["Source Serif 4", serif] text-[18px]/[120%]'>{para} </p>
        </div>
    </div>
  )
}

export default Card1