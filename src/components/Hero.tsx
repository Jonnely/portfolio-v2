import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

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
      src: "/src/assets/doge.png",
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
    <section className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-black via-[#0b0b0b] to-[#1a1a1a] px-4 overflow-hidden">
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

      {/* 💬 Hero text */}
      <div className="relative z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl font-extrabold mb-4 text-white drop-shadow-[0_3px_8px_rgba(255,255,255,0.05)]"
        >
          Hello, I'm <span className="text-gray-300">Jonnel</span> 👋
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg text-gray-400 max-w-xl mx-auto drop-shadow-[0_1px_3px_rgba(255,255,255,0.1)]"
        >
          A Java Spring Engineer exploring frontend development through animated, expressive portfolios.
        </motion.p>
      </div>
    </section>
  );
}
