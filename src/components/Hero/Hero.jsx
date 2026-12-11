import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import FloatingCards from "./FloatingCards";
function Hero() {
  return (
    <section className="relative min-h-screen flex">

     

      <div className="w-1/2 bg-white flex items-end justify-center">

         <FloatingCards />

        <HeroImage />

      </div>

     

      <div className="w-1/2 bg-black right-10 flex items-center px-30 relative">

        <HeroContent />

        <div className="absolute bottom-10 right-10 text-white">

          <h1 className="text-6xl font-black">
            2+
          </h1>

          <p className="uppercase tracking-[5px]">
            Years Experience
          </p>

        </div>

      </div>

 

      

<div className="absolute inset-0 overflow-hidden pointer-events-none z-10">

  <div className="moving-outline">

    <h1 className="outlineText">
      FULL STACK
    </h1>

    <h1 className="outlineText -mt-8">
      DEVELOPER
    </h1>

  </div>

</div>

    </section>
  );
}

export default Hero;