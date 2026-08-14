import React from 'react'

function About() {
  return (
    <div className='w-full p-20 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl  '>
      <h1 className=' text-black font-["Neue_Montreal"]  text-[4vw] leading-[4vw] tracking-tight' >Ochi is a strategic partner for fast-grow­ing tech businesses that need to raise funds, sell prod­ucts, ex­plain com­plex ideas, and hire great peo­ple.</h1>
        <div className='w-full border-t-[1px] border-[#a1b582] mt-20 pt-10 flex justify-between '>
            <div className='w-1/2 ' >
            <h1 className='text-6xl pt-5 text-black' >Our approach:</h1>
            <button className='px-6 py-4 bg-zinc-900 rounded-full text-white mt-7 flex gap-10 items-center text-[1vw] uppercase '>Read More
                <div className="w-3 h-3 bg-zinc-100 rounded-full "></div>
            </button>
            </div>
            <div className="w-1/2 h-[70vh] bg-[#accd34] rounded-3xl"></div>
        </div>    
    </div>
  )
}

export default About
