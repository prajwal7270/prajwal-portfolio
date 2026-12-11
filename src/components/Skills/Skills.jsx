import { useState } from "react";
import SkillBubble from "./SkillBubble";
import SkillPopup from "./SkillPopup";
import skills from "./skillsData";

function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  // Fixed Positions (Professional Layout)
  const positionedSkills = skills.map((skill, index) => {
    const positions = [
      { top: "5%", left: "45%" },

      { top: "20%", left: "25%" },
      { top: "20%", left: "65%" },

      { top: "40%", left: "8%" },
      { top: "40%", left: "38%" },
      { top: "40%", left: "68%" },

      { top: "62%", left: "15%" },
      { top: "62%", left: "45%" },
      { top: "62%", left: "75%" },

      { top: "84%", left: "25%" },
      { top: "84%", left: "50%" },
      { top: "84%", left: "75%" },
    ];

    return {
      ...skill,
      ...positions[index],
      size: 110,
    };
  });

  return (
    <>
      <section
        id="skills"
        className="
          relative
          min-h-screen
          bg-black
          overflow-hidden
          flex
          flex-col
          items-center
          justify-center
          px-5
          py-32
        "
      >
        {/* Background Glow */}

        <div className="absolute w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[180px] left-10 top-10" />

        <div className="absolute w-[450px] h-[450px] bg-pink-500/10 rounded-full blur-[180px] right-0 bottom-10" />

        {/* Heading */}

        <div className="z-20 text-center mb-20">

          <br />
          <br />
          <br />

          <p className="uppercase tracking-[12px] text-gray-500">
            What I Know
          
          </p>
          <br />
          <br />

          <h1 className="text-6xl md:text-8xl font-black text-white mt-8">
            SKILLS
          </h1>

          <p className="text-gray-400 mt-8 max-w-2xl mx-auto text-lg">
            Click on any floating bubble to explore my skills.
          </p>

        </div>

        {/* Bubble Container */}

        <div className="relative w-full max-w-7xl h-[750px]">

          {positionedSkills.map((skill) => (
            <div
              key={skill.id}
              className="absolute"
              style={{
                top: skill.top,
                left: skill.left,
              }}
            >
              <SkillBubble
                skill={skill}
                onClick={setSelectedSkill}
              />
            </div>
          ))}

        </div>

      </section>

      <SkillPopup
        skill={selectedSkill}
        onClose={() => setSelectedSkill(null)}
      />
    </>
  );
}

export default Skills;