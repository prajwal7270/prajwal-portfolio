import { useEffect, useRef } from "react";
import hero from "../../assets/Images/hero.png";

function HeroImage() {
  const imageRef = useRef(null);

  useEffect(() => {
    let rafId;
    let currentRotateY = 0;
    let currentRotateX = 0;
    let currentZ = 0;

    const update = () => {
      const scrollY = window.scrollY;

      // Cylindrical feel ke liye stronger rotation
      const targetRotateY = scrollY * 0.45;          // zyada rotation
      const targetRotateX = Math.sin(scrollY * 0.004) * 8;
      const targetZ = Math.sin(scrollY * 0.003) * 40; // depth

      // Smooth lerp
      currentRotateY += (targetRotateY - currentRotateY) * 0.08;
      currentRotateX += (targetRotateX - currentRotateX) * 0.08;
      currentZ += (targetZ - currentZ) * 0.08;

      if (imageRef.current) {
        imageRef.current.style.transform = `
          perspective(1600px)
          rotateY(${currentRotateY}deg)
          rotateX(${currentRotateX}deg)
          translateZ(${currentZ}px)
          scale(${1 + Math.abs(Math.sin(scrollY * 0.002)) * 0.05})
        `;
      }

      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="hero-image-wrapper">
      <img
        ref={imageRef}
        src={hero}
        alt="Prajwal"
        className="hero-3d-image h-[300px] lg:h-[700px] object-contain select-none"
        draggable="false"
      />
    </div>
  );
}

export default HeroImage;