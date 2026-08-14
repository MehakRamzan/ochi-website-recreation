import React from 'react'

function Cards() {
  return ( 
    <div className='w-full h-screen bg-zinc-900 flex items-center gap-5 px-32'>
      <div className="cardcontainer w-1/2 h-[55vh]">
      <div className="card relative rounded-xl w-full h-full bg-[#004D43] flex justify-center items-center ">
        <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
        <button className='absolute left-10 bottom-10 px-5 py-1 border-2 rounded-full text-[#CDEA68] text-[1vw] border-[#CDEA68] '>&copy;2019-2002</button>
      </div>
      
      </div>
      <div className="cardcontainer flex gap-5 w-1/2 h-[55vh] ">
      <div className="card flex justify-center items-center relative rounded-xl w-full h-full bg-[#0a2723] ">
      <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="" />
      <button className='absolute left-10 bottom-10 px-5 py-1 border-2 rounded-full text-[#ffffff] uppercase text-[1vw] border-[#ffffff] '>Rating 5.0 on Clutch</button>
      </div>
      <div className="card relative flex justify-center items-center rounded-xl w-full h-full bg-[#0a2723] ">
      <img className=' w-24 ' src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" alt="" />
      <button className='absolute left-10 bottom-10 px-5 py-1 border-2 rounded-full text-[#ffffff] text-[1vw] border-[#fffffe] '>&copy;2019-2002</button>
      </div>

      </div>

    </div>
  )
}

export default Cards
