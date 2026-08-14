import { motion } from "framer-motion";
import { useState } from "react";
import { Power4 } from "gsap";

function Feature() {
  const [isHoveringCard1, setHoveringCard1] = useState(false);
  const [isHoveringCard2, setHoveringCard2] = useState(false);

  const handleMouseEnterCard1 = () => {
    setHoveringCard1(true);
    setHoveringCard2(false);
  };

  const handleMouseLeaveCard1 = () => {
    setHoveringCard1(false);
  };

  const handleMouseEnterCard2 = () => {
    setHoveringCard2(true);
    setHoveringCard1(false);
  };

  const handleMouseLeaveCard2 = () => {
    setHoveringCard2(false);
  };

  return (
    <section id="our-work" className="w-full bg-zinc-900 py-10">
      <div className="border-b border-zinc-700 px-5 py-12 sm:px-8 lg:px-20 lg:py-20 lg:pb-10">
        <h2 className='text-4xl tracking-tight sm:text-5xl lg:text-7xl'>
          Featured Projects
        </h2>
      </div>
      <div className="px-5 sm:px-8 lg:px-20">
        <div className="mt-8 grid w-full grid-cols-1 gap-8 md:grid-cols-2 lg:mt-10 lg:gap-10">
          <div
            onMouseEnter={handleMouseEnterCard1}
            onMouseLeave={handleMouseLeaveCard1}
            className="card-container group relative aspect-[4/3] w-full"
          >
            {isHoveringCard1 && (
              <h1
                className="absolute left-full top-1/2 z-50 hidden -translate-x-1/2 -translate-y-1/2 text-8xl leading-none text-[#CDEA68] md:flex"
                style={{ fontFamily: "Test Founders Gtsk X-Cond SmB" }}
              >
                {"FYDE".split("").map((item, index) => (
                  <motion.span
                    initial={{ y: "100%" }}
                    animate={{ y: "0" }}
                    transition={{ ease: Power4.easeInOut, delay: index * 0.06 }}
                    className="inline-block"
                    key={index}
                  >
                    {item}
                  </motion.span>
                ))}
              </h1>
            )}
            <div className="card w-full h-full rounded-xl overflow-hidden">
              <img
                src="https://ochi.design/wp-content/uploads/2023/10/Fyde_Illustration_Crypto_2-663x551.png"
                alt="Fyde presentation project"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          </div>
          <div
            onMouseEnter={handleMouseEnterCard2}
            onMouseLeave={handleMouseLeaveCard2}
            className="card-container group relative aspect-[4/3] w-full"
          >
            {isHoveringCard2 && (
              <h1
                className="absolute right-full top-1/2 z-50 mr-10 hidden translate-x-1/2 -translate-y-1/2 overflow-hidden text-8xl leading-none text-[#CDEA68] md:flex"
                style={{ fontFamily: "Test Founders Gtsk X-Cond SmB" }}
              >
                {"VISE".split("").map((item, index) => (
                  <motion.span
                    initial={{ y: "100%" }}
                    animate={{ y: "0" }}
                    transition={{ ease: Power4.easeInOut, delay: index * 0.06 }}
                    className="inline-block"
                    key={index}
                  >
                    {item}
                  </motion.span>
                ))}
              </h1>
            )}
            <div className="card w-full h-full rounded-xl overflow-hidden">
              <img
                src="https://ochi.design/wp-content/uploads/2022/09/Vise_front2-663x551.jpg"
                alt="Vise presentation project"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Feature;
