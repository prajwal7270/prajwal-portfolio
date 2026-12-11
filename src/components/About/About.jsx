import AboutContent from "./AboutContent";
import AboutStats from "./AboutStats";

function About() {
  return (
    <section
      id="about"
      className="
        bg-black
        text-white
        min-h-screen
        flex
        items-center
        justify-center
        px-6
        py-40
      "
    >
      <div
        className="
          w-full
          max-w-7xl
          flex
          flex-col
          items-center
          justify-center
          gap-32
        "
      >
        <AboutContent />

        <AboutStats />
      </div>
    </section>
  );
}

export default About;