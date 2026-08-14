import { useEffect, useState } from "react";

function Eye() {
  const [rotate, setRotate] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      let mouseX = e.clientX;
      let mouseY = e.clientY;

      let deltaX = mouseX - window.innerWidth / 2;
      let deltaY = mouseY - window.innerHeight / 2;

      let angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);

      setRotate(angle-180);
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Cleanup function to remove the event listener
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div>
      <section className="eyes h-[55svh] min-h-[28rem] w-full overflow-hidden sm:h-[70svh] lg:h-screen" aria-label="Interactive eyes">
        <div data-scroll data-scroll-speed = "-.7" className="w-full h-full bg-cover relative bg-center bg-[url('https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-scaled.jpg')] ">
          <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 gap-4 sm:gap-8 lg:gap-10">
            <div className="flex h-[clamp(7.5rem,15vw,15rem)] w-[clamp(7.5rem,15vw,15rem)] items-center justify-center rounded-full bg-white">
              <div className="w-2/3 h-2/3 bg-black rounded-full relative">
                <div
                  style={{ transform: `translate(-50%, -50%) rotate(${rotate}deg)` }}
                  className="line w-full h-10 absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%]"
                >
                  <div className="h-6 w-6 rounded-full bg-white sm:h-10 sm:w-10"></div>
                </div>
              </div>
            </div>
            <div className="flex h-[clamp(7.5rem,15vw,15rem)] w-[clamp(7.5rem,15vw,15rem)] items-center justify-center rounded-full bg-white">
              <div className="w-2/3 h-2/3 bg-black rounded-full relative">
                <div
                  style={{ transform: `translate(-50%, -50%) rotate(${rotate}deg)` }}
                  className="line w-full h-10 absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%]"
                >
                  <div className="h-6 w-6 rounded-full bg-white sm:h-10 sm:w-10"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Eye;
