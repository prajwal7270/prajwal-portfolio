import { AnimatePresence, motion } from "framer-motion";

function SkillPopup({ skill, onClose }) {
  return (
    <AnimatePresence>
      {skill && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md px-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.6,
              y: 80,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.6,
              y: 80,
            }}
            transition={{
              duration: 0.45,
              ease: "easeOut",
            }}
            onClick={(e) => e.stopPropagation()}
            className="
              relative
              w-full
              max-w-xl
              rounded-3xl
              bg-white/10
              backdrop-blur-2xl
              p-10
              shadow-2xl
            "
          >
            {/* Glow */}
            <div
              className="absolute inset-0 rounded-3xl opacity-30 blur-3xl"
              style={{
                background: skill.color,
              }}
            />

            <div className="relative z-10">
              <h1
                className="text-5xl font-black mb-6"
                style={{
                  color: skill.color,
                }}
              >
                {skill.name}
              </h1>

              <p className="text-gray-300 text-lg leading-8">
                {skill.description}
              </p>

              <button
                onClick={onClose}
                className="
                  mt-10
                  px-6
                  py-3
                
                  text-white
                  font-bold
                  hover:scale-105
                  transition
                "
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SkillPopup;