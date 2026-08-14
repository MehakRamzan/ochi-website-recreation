function About() {
  return (
    <section id="about-us" className="w-full rounded-t-3xl bg-[#CDEA68] px-5 py-14 sm:px-8 lg:p-20">
      <h2 className="max-w-7xl text-[clamp(2rem,4vw,4rem)] leading-[1.05] tracking-tight text-black">
        Ochi is a strategic partner for fast-growing tech businesses that need to raise funds, sell products, explain complex ideas, and hire great people.
      </h2>
      <div className="mt-12 flex w-full flex-col gap-10 border-t border-[#a1b582] pt-8 md:mt-20 md:flex-row md:justify-between md:pt-10">
        <div className="md:w-1/2">
          <h3 className="pt-2 text-4xl text-black sm:text-5xl lg:pt-5 lg:text-6xl">Our approach:</h3>
          <button className="mt-7 flex min-h-12 items-center gap-8 rounded-full bg-zinc-900 px-6 py-3 text-sm uppercase text-white transition-opacity hover:opacity-85 sm:gap-10">
            Read More
            <span className="h-3 w-3 rounded-full bg-zinc-100" />
          </button>
        </div>
        <div className="aspect-[4/3] w-full rounded-3xl bg-[#accd34] md:w-1/2" />
      </div>
    </section>
  );
}

export default About;
