import { useEffect, useMemo, useRef, useState } from "react";
import bg3 from "../assets/bg3.png";
import japanese from "../assets/japanese.jpg";
import native from "../assets/american.jpg";
import irish from "../assets/irish.jpg";


function Myths() {
  const slides = useMemo(
    () => [
      {
        id: 0,
        title: "Japanese Folklore",
        subtitle: "Fireflies as Souls and Symbols of LoveFireflies are static",
        img: japanese,
        paragraph:
          "In Japanese folklore, fireflies, or hotaru, are thought to be the wandering souls of ancestors or lost loved ones. They drift gently through the night, guiding travelers and reminding people of the bond between the living and the departed. One story tells of a samurai whose lost love returned as a firefly, lighting his path through the dark forest.",
      },
      {
        id: 1,
        title: "Native American Tales",
        subtitle: "Links to Stars, Fire, and Knowledge",
        img: native,
        paragraph:
          "In several Native American traditions, fireflies are tiny fragments of starlight sent to Earth to light the way for dreamers and travelers. The Cherokee tell of a fox who stole fire from the heavens and scattered it as fireflies across the land. These lights symbolize connection between the earth and the celestial, guiding those who are lost.",
      },
      {
        id: 2,
        title: "Irish Folklore",
        subtitle: "Fairies, Spirits, and Wishes",
        img: irish,
        paragraph:
          "In Irish folklore, fireflies are thought to be the glowing lanterns of fairies. On misty nights, the fairies would light these tiny lanterns to travel between hidden glens and forests. Villagers believed that if you followed a firefly’s glow, you might stumble upon a fairy circle or be granted a small wish. Some also said these magical lights could guide lost travelers safely home, like gentle spirits watching over the land.",
      },
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const sectionRef = useRef(null);
  const [parallaxY, setParallaxY] = useState(0);
  const rafRef = useRef(0);

  const next = () => setIndex((prev) => (prev + 1) % slides.length);
  const prev = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);

  const lastTriggerTimeRef = useRef(0);

  const handleMouseMove = (e) => {
    if (isDetailOpen) return; // pause navigation while modal is open

    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const xWithin = e.clientX - rect.left;
    const centerX = rect.width / 2;
    const now = Date.now();
    const cooldownMs = 450;
    const deadZone = rect.width * 0.20; // 20% dead zone around center

    if (now - lastTriggerTimeRef.current < cooldownMs) return;

    if (xWithin > centerX + deadZone) {
      next();
      lastTriggerTimeRef.current = now;
    } else if (xWithin < centerX - deadZone) {
      prev();
      lastTriggerTimeRef.current = now;
    }
  };
  const headingRef = useRef(null);

  useEffect(() => {
    if (!headingRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fadeInUp");
            observer.unobserve(entry.target); // only animate once
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(headingRef.current);

    return () => observer.disconnect();
  }, []);


  // Close on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setIsDetailOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Parallax background
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        const viewportH = window.innerHeight || 0;
        // Compute progress of the section through viewport (-1..1 roughly)
        const centerOffset = rect.top + rect.height / 2 - viewportH / 2;
        const offset = Math.max(-160, Math.min(160, -centerOffset * 0.12));
        setParallaxY(offset);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const rotationDeg = index * -120; // three slides: 0, 120, 240
  const radiusPx = 520; // distance from center for depth

  const activeSlide = slides[index];

  return (
    <div
      ref={sectionRef}
      style={{
        backgroundImage: `url(${bg3})`,
        backgroundPosition: `center ${parallaxY}px`,
        willChange: "background-position",
      }}
      className="h-screen bg-cover "
    >
      <div className="absolute inset-0 " />
      <div className="relative z-10 h-full w-full flex flex-col items-center justify-center gap-8">
        <h2
          ref={headingRef}
          className="text-4xl font-bold text-white mb-8 text-center drop-shadow-[0_0_7px_yellow] opacity-0"
        >
          Mystical Firefly Tales
        </h2>

        <div
          className="carousel w-full flex items-center justify-center px-4 sm:px-8 pt-10 "
          onMouseMove={handleMouseMove}
        >
          <div
            className="carousel__ring"
            style={{
              transform: `translateZ(-${radiusPx}px) rotateY(${rotationDeg}deg)`,
            }}
          >
            {slides.map((slide, i) => {
              const baseAngle = i * 120;
              const isActive = i === index;
              return (
                <div
                  key={slide.id}
                  className="carousel__item"
                  style={{
                    transform: `rotateY(${baseAngle}deg) translateZ(${radiusPx}px)`,
                  }}
                >
                  <div
                    className={`h-full w-full overflow-hidden rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_10px_40px_rgba(0,0,0,0.4)] ${
                      isActive ? "cursor-pointer" : "cursor-default"
                    }`}
                    onClick={() => {
                      if (isActive) setIsDetailOpen(true);
                    }}
                  >
                    <div className="h-40 sm:h-48 w-full overflow-hidden">
                      <img
                        src={slide.img}
                        alt={slide.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-5 text-white">
                      <div className="text-xl font-semibold">{slide.title}</div>
                      <div className="text-white/80 mt-1">{slide.subtitle}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex gap-2">
          {slides.map((s, i) => (
            <span
              key={s.id}
              onClick={() => setIndex(i)}
              className={`h-2.5 w-2.5 rounded-full cursor-pointer ${
                i === index ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {isDetailOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsDetailOpen(false)}
        >
          <div
            className="relative max-w-2xl w-full bg-[#0b0b10]/95 text-white rounded-2xl border border-white/20 shadow-[0_20px_80px_rgba(0,0,0,0.6)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="Close"
              className="absolute top-3 right-3 h-9 w-9 rounded-full text-[#ffffff] text-xl leading-none flex items-center justify-center "
              onClick={() => setIsDetailOpen(false)}
            >
              ×
            </button>

            <div className="p-6">
              <img
                src={activeSlide.img}
                alt={activeSlide.title}
                className="w-full h-90 object-cover rounded-lg"
              />
              <h3 className="text-2xl font-semibold">{activeSlide.title}</h3>
              <p className="mt-2 text-white/80">{activeSlide.subtitle}</p>
              <p className="mt-4 text-white">{activeSlide.paragraph}</p>
            </div>
          </div>
        </div>
      )}

      <style>{`
  @keyframes fadeInUp {
    0% { opacity: 0; transform: translateY(30px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  .animate-fadeInUp {
    animation: fadeInUp 1s ease-out forwards;
  }
`}</style>
    </div>
  );
}

export default Myths;