import { motion } from "framer-motion";
import { FaArrowUpLong } from "react-icons/fa6";


function Landing() {

  return (
    <main data-scroll data-scroll-speed="-.3" className="flex min-h-[calc(100svh-92px)] w-full flex-col bg-zinc-900">
      <div className="px-5 pb-14 pt-[10vh] sm:px-8 lg:px-20 lg:py-[8vh]">
        {["We Create", "Eyes Opening", "Presentations"].map((item, index) => {
          return (
            <div className="flex w-fit max-w-full items-center" key={item}>
              {index === 1 && (
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "clamp(3.4rem, 9vw, 9rem)" }}
                  transition={{ ease: [0.87, 0, 0.13, 1] , duration: 1}}
                  className="relative mr-2 h-[clamp(2.4rem,5.7vw,5.7rem)] shrink-0 overflow-hidden rounded-md sm:mr-[1vw]"
                >
                  {" "}
                  <img
                    className="h-full w-full object-cover"
                    src="https://ochi.design/wp-content/uploads/2022/04/content-image01.jpg"
                    alt="Ochi presentation project preview"
                  />{" "}
                </motion.div>
              )}

              <div className="masker overflow-hidden ">
                <h1
                  className="flex h-full items-center whitespace-nowrap text-[clamp(3.25rem,9vw,9rem)] uppercase leading-[0.78]"
                  style={{ fontFamily: "Test Founders Gtsk X-Cond SmB" }}
                >
                  {item}
                </h1>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-auto flex flex-col gap-5 border-t border-zinc-800 px-5 py-6 sm:px-8 md:flex-row md:flex-wrap md:items-center md:justify-between lg:px-20 lg:py-10">
        {[
          "For Public and Private Companies",
          "From the first pitch to IPO",
        ].map((item) => (
          <p key={item} className="text-base font-light leading-snug tracking-tight">
            {item}
          </p>
        ))}

        <a href="#contact" className="flex w-fit items-center gap-3 md:gap-5">
          <span className="flex min-h-11 items-center rounded-full border border-zinc-500 px-5 py-2 text-sm font-light uppercase transition-colors hover:bg-white hover:text-zinc-900">
            Start the project{" "}
          </span>
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-500">
            <span className="rotate-[45deg]">
              <FaArrowUpLong />
            </span>
          </span>
        </a>
      </div>
    </main>
  );
}

export default Landing;


