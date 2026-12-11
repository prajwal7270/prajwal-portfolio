import { motion } from "framer-motion";

function SkillBubble({ skill, onClick }) {
  return (
    <motion.div
      initial={{
        x: Math.random() * 300 - 150,
        y: Math.random() * 300 - 150,
        scale: 0,
      }}
      animate={{
        y: [0, -20, 0, 20, 0],
        x: [0, 15, 0, -15, 0],
        rotate: [0, 5, -5, 0],
        scale: 1,
      }}
      transition={{
        scale: {
          duration: 0.6,
        },
        y: {
          repeat: Infinity,
          duration: 5 + Math.random() * 2,
          ease: "easeInOut",
        },
        x: {
          repeat: Infinity,
          duration: 6 + Math.random() * 2,
          ease: "easeInOut",
        },
        rotate: {
          repeat: Infinity,
          duration: 8,
          ease: "easeInOut",
        },
      }}
      whileHover={{
        scale: 1.15,
        y: -8,
      }}
      whileTap={{
        scale: 0,
        rotate: 360,
      }}
      onClick={() => onClick(skill)}
      className="
        absolute
        cursor-pointer
        rounded-full
        flex
        items-center
        justify-center
        font-bold
        text-white
        backdrop-blur-xl
        border
        border-white/20
        shadow-xl
        select-none
      "
  style={{
  width: skill.size,
  height: skill.size,
  background: `${skill.color}30`,
  boxShadow: `0 0 35px ${skill.color}`,
}}
    >
      <span className="text-lg">{skill.name}</span>
    </motion.div>
  );
}

export default SkillBubble;