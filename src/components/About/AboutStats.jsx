import { motion } from "framer-motion";

const stats = [
  { number: "2+", text: "Years Experience" },
  { number: "25+", text: "Projects" },
  { number: "15+", text: "Happy Clients" },
  { number: "100%", text: "Passion" },
];

function AboutStats() {
  return (
    <div className="max-w-7xl mx-auto mt-36 grid grid-cols-2 lg:grid-cols-4 gap-16 text-center">

      {stats.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            delay: index * 0.2,
          }}
          whileHover={{
            scale: 1.08,
            y: -10,
          }}
          className="cursor-pointer"
        >
          <h1 className="text-6xl lg:text-7xl font-black">
            {item.number}
          </h1>

          <p className="content-font mt-6 text-gray-400 uppercase tracking-[5px]">
            {item.text}
          </p>
        </motion.div>
      ))}

    </div>
  );
}

export default AboutStats;