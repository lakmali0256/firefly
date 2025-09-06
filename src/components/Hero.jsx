import { useState, useEffect, useRef } from "react";
import hero from "../assets/hero.png";
import Navbar from "./Navbar";

function Hero() {
  const [fireflies, setFireflies] = useState([]);
  const headingRef = useRef(null);

  // Generate fireflies
  useEffect(() => {
    const generateFireflies = () => {
      const newFireflies = [];
      for (let i = 0; i < 25; i++) {
        newFireflies.push({
          id: i,
          x: Math.random() * 90,
          y: Math.random() * 90,
          size: Math.random() * 4 + 2,
          animationDuration: Math.random() * 8 + 12,
          delay: Math.random() * 5,
          path: generateFireflyPath(),
        });
      }
      setFireflies(newFireflies);
    };

    const generateFireflyPath = () => {
      const points = [];
      for (let i = 0; i <= 100; i += 20) {
        points.push({
          x: Math.random() * 100,
          y: Math.random() * 100,
        });
      }
      return points;
    };

    generateFireflies();
  }, []);

  // Fade-in animation for heading
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fadeInUp");
          }
        });
      },
      { threshold: 0.2 }
    );

    if (headingRef.current) observer.observe(headingRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative">
      {/* Background Image */}
      <div
        style={{ backgroundImage: `url(${hero})` }}
        className="h-screen bg-cover bg-bottom relative overflow-hidden"
      >
        <Navbar />

        {/* Fireflies */}
        {fireflies.map((firefly) => {
          const moveAnim = `firefly-move-${firefly.id}`;
          const keyframes = `
            @keyframes ${moveAnim} {
              0%   { transform: translate(${firefly.path[0].x}vw, ${firefly.path[0].y}vh); }
              20%  { transform: translate(${firefly.path[1].x}vw, ${firefly.path[1].y}vh); }
              40%  { transform: translate(${firefly.path[2].x}vw, ${firefly.path[2].y}vh); }
              60%  { transform: translate(${firefly.path[3].x}vw, ${firefly.path[3].y}vh); }
              80%  { transform: translate(${firefly.path[4].x}vw, ${firefly.path[4].y}vh); }
              100% { transform: translate(${firefly.path[5].x}vw, ${firefly.path[5].y}vh); }
            }
          `;
          return (
            <div key={firefly.id}>
              <style>{keyframes}</style>
              <div
                className="absolute rounded-full bg-yellow-300"
                style={{
                  width: `${firefly.size}px`,
                  height: `${firefly.size}px`,
                  left: `${firefly.x}%`,
                  top: `${firefly.y}%`,
                  boxShadow:
                    "0 0 8px #fcd34d, 0 0 16px #fcd34d, 0 0 24px #fcd34d",
                  animation: `
                    ${moveAnim} ${firefly.animationDuration}s ease-in-out infinite,
                    firefly-glow 2s ease-in-out infinite alternate,
                    firefly-float 3s ease-in-out infinite
                  `,
                  animationDelay: `${firefly.delay}s, ${firefly.delay}s, ${
                    firefly.delay * 0.5
                  }s`,
                }}
              />
            </div>
          );
        })}

        {/* Hero Content */}
        <div className="flex justify-start items-center h-full pl-8">
          <h1
            ref={headingRef}
            className="text-5xl  font-extrabold text-white drop-shadow-[0_0_7px_yellow] max-w-4xl opacity-0 tracking-wide pl-20"
          >
            Little Lanterns of the Night
          </h1>
          

          {/* Scroll Indicator */}
          
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp {
          animation: fadeInUp 1.2s ease-out forwards;
        }

        @keyframes firefly-glow {
          0% { opacity: 0.4; filter: brightness(0.8) blur(0px); }
          50% { opacity: 1; filter: brightness(1.8) blur(0.5px); }
          100% { opacity: 0.6; filter: brightness(1) blur(0px); }
        }
        @keyframes firefly-float {
          0%, 100% { transform: translateY(0px) scale(1); }
          33% { transform: translateY(-8px) scale(1.1); }
          66% { transform: translateY(4px) scale(0.9); }
        }
        .absolute:nth-child(2n) { animation-direction: reverse; }
        .absolute:nth-child(3n) { animation-delay: 1s; }
        .absolute:nth-child(4n) { animation-timing-function: ease-in-out; }
        .absolute:nth-child(5n) { animation-duration: 18s; }
      `}</style>
    </div>
  );
}

export default Hero;