import { motion } from "framer-motion";

function AboutContent() {
  return (
    <div className="max-w-6xl mx-auto text-center">
        <br />
        <br />
        <br />

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="content-font uppercase tracking-[12px] text-gray-500 text-lg"
      >
        About Me
      </motion.p>

      <br />
      <br />
      <br />

      <motion.h2
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="
          name-font
          mt-10
          text-5xl
          sm:text-6xl
          md:text-6xl
          lg:text-[6rem]
          xl:text-[4rem]
          font-black
          leading-[0.95]
          text-white
        "
      >
        I DON'T JUST
        <br />
        WRITE CODE.
        <br />
        I BUILD
        <br />
        DIGITAL EXPERIENCES.
      </motion.h2>

<br />
<br />
<br />
<motion.div
  className="relative inline-block overflow-hidden"
>
  <motion.p
    className="
      content-font
      max-w-4xl
      mx-auto
      text-center
      text-xl
      lg:text-2xl
      leading-[2.3]
      tracking-wide
      text-gray-400
      relative
      z-10
    "
  >
    I'm <span className="text-white font-semibold">Prajwal Nagrale</span>,
    a Full Stack Developer, Trainer and Data Science Specialist.
    I build fast, scalable and modern web applications using React,
    Node.js, Express, MongoDB and Artificial Intelligence.
    My goal is to create digital products that are visually impressive,
    user-friendly and high performing.
  </motion.p>

  {/* Moving Light */}
  <motion.div
    animate={{
      x: ["-120%", "120%"],
    }}
    transition={{
      duration: 2.5,
      repeat: Infinity,
      ease: "linear",
    }}
    className="
      absolute
      top-0
      left-0
      h-full
      w-24
      bg-gradient-to-r
      from-transparent
      via-white/20
      to-transparent
      blur-xl
      rotate-12
      pointer-events-none
    "
  />
</motion.div>

    </div>
  );
}

export default AboutContent;