function Cards() {
  return ( 
    <section className='grid w-full grid-cols-1 gap-5 bg-zinc-900 px-5 py-16 sm:px-8 md:grid-cols-2 lg:px-20 xl:px-32'>
      <div className="cardcontainer aspect-[4/3] w-full md:aspect-auto md:min-h-[24rem]">
      <div className="card relative rounded-xl w-full h-full bg-[#004D43] flex justify-center items-center ">
        <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="Ochi" />
        <span className='absolute bottom-6 left-6 rounded-full border-2 border-[#CDEA68] px-4 py-2 text-xs text-[#CDEA68] sm:bottom-10 sm:left-10 sm:px-5'>&copy;2019-2022</span>
      </div>
      
      </div>
      <div className="cardcontainer grid w-full grid-cols-1 gap-5 sm:grid-cols-2 md:min-h-[24rem]">
      <div className="card flex justify-center items-center relative rounded-xl w-full h-full bg-[#0a2723] ">
      <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="Clutch" />
      <span className='absolute bottom-6 left-6 rounded-full border-2 border-white px-4 py-2 text-xs uppercase text-white sm:bottom-10 sm:left-8'>Rating 5.0 on Clutch</span>
      </div>
      <div className="card relative flex justify-center items-center rounded-xl w-full h-full bg-[#0a2723] ">
      <img className='w-24' src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" alt="Business Bootcamp alumni" />
      <span className='absolute bottom-6 left-6 rounded-full border-2 border-white px-4 py-2 text-xs text-white sm:bottom-10 sm:left-8'>&copy;2019-2022</span>
      </div>

      </div>

    </section>
  )
}

export default Cards
