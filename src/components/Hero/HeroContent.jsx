function HeroContent() {
  return (
    <div
      className="
        hero-content
        max-w-2xl
        space-y-10
        ml-8
        md:ml-14
        lg:ml-20
      "
    >
      {/* Intro */}

      <p
        className="
          content-font
          text-xl
          lg:text-2xl
          uppercase
          tracking-[0.35em]
          text-gray-300
        "
      >
        Hello, I'm
      </p>

      {/* Name */}

      <h1
        className="
          name-font
          text-3xl
          sm:text-5xl
          md:text-5xl
          lg:text-6xl
          xl:text-[6rem]
          font-extrabold
          text-white
          leading-[0.9]
          tracking-tight
        "
      >
        Prajwal
        <br />
        Nagrale
      </h1>

     

      <h2
        className="
          content-font
          text-2xl
          md:text-3xl
          lg:text-4xl
          font-semibold
          tracking-wide
          text-gray-300
        "
      >
        Full Stack Developer
      </h2>

      {/* Description */}

      <p
        className="
          content-font
          text-lg
          lg:text-xl
          leading-10
          tracking-wide
          text-gray-400
          max-w-xl
        "
      >
        I create modern websites with React, Node.js,
        Express, MongoDB and AI-powered applications.
      </p>

      {/* Buttons */}

      <div className="flex flex-wrap gap-6 pt-3">

        <button
          className="
            content-font
            px-8
            py-4
            rounded-full
            bg-black
            text-white
            font-semibold
            hover:scale-105
            duration-300
          "
        >
          View Projects
        </button>

        <button
          className="
            content-font
            px-8
            py-4
            rounded-full
            border-2
            border-black
            text-white
            hover:bg-white
            hover:text-black
            duration-300
          "
        >
          Download Resume
        </button>

      </div>

    </div>
  );
}

export default HeroContent;