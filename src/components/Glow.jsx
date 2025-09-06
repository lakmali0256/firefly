import { useState, useEffect, useRef } from "react";
import bg2 from "../assets/bg2.png";
import Firefly from "../assets/Firefly.png";

function Glow() {
  const [fireflies, setFireflies] = useState([]);

  const headingRef = useRef(null);
  const box1Ref = useRef(null);
  const box2Ref = useRef(null);

  useEffect(() => {
    const generateFireflies = () => {
      const newFireflies = [];
      for (let i = 0; i < 15; i++) {
        newFireflies.push({
          id: i,
          x: Math.random() * 60 + 20,
          y: Math.random() * 60 + 20,
          size: Math.random() * 3 + 2,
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
          x: (Math.random() - 0.5) * 150,
          y: (Math.random() - 0.5) * 150,
        });
      }
      return points;
    };

    generateFireflies();
  }, []);


  useEffect(() => {
    const elements = [
      { ref: headingRef, class: "animate-fadeInUp" },
      { ref: box1Ref, class: "animate-slideInRight" },
      { ref: box2Ref, class: "animate-slideInRight" },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(
              elements.find((e) => e.ref.current === entry.target).class
            );
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach(({ ref }) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div
      style={{ backgroundImage: `url(${bg2})` }}
      className="m-0 p-0 w-full h-screen bg-cover"
    >
      <div className="grid grid-cols-2 h-full">
        {/* Left Side - Image */}
        <div className="pl-40 pt-30 relative">
          <img
            src={Firefly}
            alt="Left Side"
            className="h-150 w-75 object-contain animate-pulse"
          />

          {/* Fireflies around the image */}
          {fireflies.map((firefly) => {
            const moveAnim = `firefly-move-${firefly.id}`;
            const keyframes = `
              @keyframes ${moveAnim} {
                0%   { transform: translate(${firefly.path[0].x}px, ${firefly.path[0].y}px); }
                20%  { transform: translate(${firefly.path[1].x}px, ${firefly.path[1].y}px); }
                40%  { transform: translate(${firefly.path[2].x}px, ${firefly.path[2].y}px); }
                60%  { transform: translate(${firefly.path[3].x}px, ${firefly.path[3].y}px); }
                80%  { transform: translate(${firefly.path[4].x}px, ${firefly.path[4].y}px); }
                100% { transform: translate(${firefly.path[5].x}px, ${firefly.path[5].y}px); }
              }
            `;
            return (
              <div key={firefly.id}>
                <style>{keyframes}</style>
                <div
                  className="absolute rounded-full bg-yellow-300 pointer-events-none"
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
        </div>

        {/* Right Side - Text Content */}
        <div className="flex flex-col justify-center space-y-8 pr-40">
          {/* Heading */}
          <h2
            ref={headingRef}
            className="text-4xl font-bold text-white mb-8 text-center drop-shadow-[0_0_7px_yellow] opacity-0"
          >
            The Secret of Their Glow
          </h2>

          {/* First Paragraph Box */}
          <div
            ref={box1Ref}
            className="backdrop-blur-md bg-white/10 rounded-lg p-6 border border-white/20 shadow-lg transform hover:scale-105 transition-all duration-300 opacity-0"
          >
            <h3 className="text-xl font-semibold text-amber-200 mb-3">
              Bioluminescence Magic
            </h3>
            <p className="text-white leading-relaxed">
              Inside their tiny tummies are special cells filled with a sparkly
              potion called <span className="font-bold">luciferin</span>. When
              it meets oxygen and a little helper enzyme named luciferase, poof!
              — a gentle glow appears, almost like nature’s fairy light. And the
              sweetest part? They shine without making any heat, just pure
              glowing magic.
            </p>
          </div>

          {/* Second Paragraph Box */}
          <div
            ref={box2Ref}
            className="backdrop-blur-md bg-white/10 rounded-lg p-6 border border-white/20 shadow-lg transform hover:scale-105 transition-all duration-300 opacity-0"
          >
            <h3 className="text-xl font-semibold text-amber-200 mb-3">
              Nature's Communication
            </h3>
            <p className="text-white leading-relaxed">
              Each species of firefly has its own unique flashing pattern, like
              a secret code. Males flash specific sequences to attract females
              of their species, creating a magical dance of light that has
              captivated humans for centuries.
            </p>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRight {
          0% { opacity: 0; transform: translateX(50px); }
          100% { opacity: 1; transform: translateX(0); }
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
        .animate-fadeInUp { animation: fadeInUp 1s ease-out forwards; }
        .animate-slideInRight { animation: slideInRight 0.8s ease-out forwards; }
        .delay-200 { animation-delay: 0.2s; }
      `}</style>
    </div>
  );
}

export default Glow;
