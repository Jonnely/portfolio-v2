import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { HeroParallax, FadeIn, StaggerList, MagneticButton } from "./animations/animation";

export default function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [flipped, setFlipped] = useState<number[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const dx = useSpring(mx, { stiffness: 100, damping: 12 });
  const dy = useSpring(my, { stiffness: 100, damping: 12 });

  const generatePath = () => {
    const random = () => Math.floor(Math.random() * 80) + 10;
    const points = 5;
    const top = Array.from({ length: points }, () => `${random()}%`);
    const left = Array.from({ length: points }, () => `${random()}%`);
    return { top, left };
  };

  const [floatingDogs] = useState(() =>
    Array.from({ length: 5 }).map(() => ({
      src: "/images/doge.png",
      size: "w-48",
      path: generatePath(),
    }))
  );

  const handleFlip = (index: number) => {
    setFlipped((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <>
      <HeroParallax title="Hi, I'm Jonnel" subtitle="Im just here copy pasting the code from ChatGPT" />
        {/* 🐶 Floating doges */}
        {floatingDogs.map((dog, index) => {
          const isFlipped = flipped.includes(index);
          return (
            <motion.img
              key={index}
              src={dog.src}
              alt={`doge-${index}`}
              className={`absolute ${dog.size} opacity-30 z-0 select-none cursor-pointer`}
              style={{
                top: dog.path.top[0],
                left: dog.path.left[0],
                transform: isFlipped ? "scaleX(-1)" : "scaleX(1)",
              }}
              animate={{ top: dog.path.top, left: dog.path.left }}
              transition={{
                duration: 20 + index * 3,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
              onMouseEnter={() => handleFlip(index)}
            />
          );
        })}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <FadeIn><h2 className="text-3xl font-bold">Projects</h2></FadeIn>
        <StaggerList items={["App A","App B","App C"].map(t => <div className="p-4 rounded-xl bg-white/5">{t}</div>)} />
        <div className="mt-10"><MagneticButton>Contact Me</MagneticButton></div>
      </section>
    </>
  );
}
