import { motion } from "framer-motion";



function Marquee() {

  return (
    <section data-scroll data-scroll-section className='w-full overflow-hidden rounded-t-3xl bg-[#004D43] py-12 sm:py-16 lg:py-20' aria-label="We are Ochi">
      <div className="text border-t-[1px] border-b-[1px] border-zinc-300  flex whitespace-nowrap overflow-hidden ">
       
          <motion.h1
          initial = {{x:'0'}}
          animate = {{x: "-100%"}}
          transition={{ease: "linear" , repeat: Infinity , duration: 5 }}
          className="pr-10 text-[clamp(8rem,27vw,27rem)] leading-[0.75] uppercase lg:pr-20" style={{ fontFamily: 'Test Founders Gtsk X-Cond SmB' }}>
            we are ochi 
          </motion.h1>
          <motion.h1
         initial = {{x:'0'}}
         animate = {{x: "-100%"}}
         transition={{ease: "linear" , repeat: Infinity , duration: 5 }}
          className="pr-10 text-[clamp(8rem,27vw,27rem)] leading-[0.75] uppercase lg:pr-20" style={{ fontFamily: 'Test Founders Gtsk X-Cond SmB' }}>
            we are ochi 
          </motion.h1>
      
      </div>
    </section>
    
  );
}

export default Marquee;
