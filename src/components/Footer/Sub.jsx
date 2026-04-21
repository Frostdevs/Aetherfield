import React from 'react'
import Button from '../button/Button'

const Sub = ({question, btext}) => {
  return (
     <section className=" w-full px-5 py-30 bg-[#F6F8FB]">
        <p className=' text-center font-["Radio Canada Big", sans-serif] text-[40px]/[100%] font-medium '>{question}</p>
       <div className=" place-self-center mt-8"><Button text={btext}/></div>
      </section>
  )
}

export default Sub