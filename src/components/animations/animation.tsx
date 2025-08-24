import React, { useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";

/**
 * Portfolio Animations Kit
 * - Drop-in components you can use across your pages
 * - TailwindCSS for styling; Framer Motion for animations
 *
 * How to use:
 * 1) Ensure you have framer-motion installed: npm i framer-motion
 * 2) Import any component below and wrap your sections/content.
 * 3) Tweak durations / delays with props.
 */

/********************\
 * 1) Fade + Stagger *
\********************/
export const FadeIn: React.FC<{
  as?: keyof JSX.IntrinsicElements;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
  children: React.ReactNode;
}> = ({ as = "div", delay = 0, duration = 0.6, y = 12, className, children }) => {
  const Cmp: any = motion[as as keyof typeof motion] ?? motion.div;
  return (
    <Cmp
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay, duration, ease: "easeOut" }}
      className={className}
    >
      {children}
    </Cmp>
  );
};

export const StaggerList: React.FC<{
  items: React.ReactNode[];
  interval?: number;
  className?: string;
}> = ({ items, interval = 0.08, className }) => (
  <ul className={className}>
    {items.map((child, i) => (
      <FadeIn as="li" key={i} delay={i * interval}>
        {child}
      </FadeIn>
    ))}
  </ul>
);

/*****************************\
 * 2) Magnetic / Gooey Button *
\*****************************/
export const MagneticButton: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 300, damping: 20 });
  const y = useSpring(my, { stiffness: 300, damping: 20 });

  return (
    <motion.button
      ref={ref}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        mx.set(dx * 0.25);
        my.set(dy * 0.25);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{ x, y }}
      className={
        "relative inline-flex items-center justify-center px-6 py-3 rounded-2xl shadow-lg " +
        "font-medium select-none overflow-hidden transition-[box-shadow] duration-300 " +
        "hover:shadow-xl active:scale-[0.98] bg-gradient-to-r from-sky-500 to-indigo-500 text-white " +
        (className ?? "")
      }
    >
      <span className="relative z-10">{children}</span>
      <motion.span
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(600px 300px at var(--mx,50%) var(--my,50%), white, transparent)",
        }}
      />
    </motion.button>
  );
};

/************************\
 * 3) Parallax Hero Strip *
\************************/
export const HeroParallax: React.FC<{
  title: string;
  subtitle?: string;
  imageUrl?: string; // optional decorative BG image placed in /public
}> = ({ title, subtitle, imageUrl }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -20]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden min-h-[72vh] grid place-items-center bg-gradient-to-b from-slate-900 to-slate-900 text-white">
      {imageUrl && (
        <motion.img
          src={imageUrl}
          alt=""
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-15"
          style={{ y: y1 }}
        />
      )}
      <motion.div style={{ y: y2 }} className="relative z-10 text-center max-w-3xl px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 text-base md:text-lg text-white/80">{subtitle}</p>
        )}
        <div className="mt-8 flex items-center justify-center gap-3">
          <MagneticButton>View Projects</MagneticButton>
          <MagneticButton className="from-emerald-500 to-teal-500">Contact Me</MagneticButton>
        </div>
      </motion.div>
      <motion.div style={{ y: y3 }} className="absolute -z-0 -bottom-24 left-1/2 -translate-x-1/2 w-[120%] h-64 bg-gradient-to-t from-slate-900 to-transparent blur-3xl opacity-80" />
    </section>
  );
};

/*****************************\
 * 4) Floating (Subtle Hover) *
\*****************************/
export const FloatingCard: React.FC<{
  className?: string;
  children: React.ReactNode;
}> = ({ className, children }) => {
  const [hovered, setHovered] = useState(false);
  const ty = useSpring(hovered ? -6 : 0, { stiffness: 200, damping: 18 });
  const r = useSpring(hovered ? -1 : 0, { stiffness: 180, damping: 16 });

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ y: ty, rotate: r }}
      className={
        "rounded-2xl p-5 bg-white/5 border border-white/10 backdrop-blur-lg shadow-lg " +
        (className ?? "")
      }
    >
      {children}
    </motion.div>
  );
};

/************************\
 * 5) Reveal On Viewport *
\************************/
export const RevealOnScroll: React.FC<{
  children: React.ReactNode;
  amount?: number; // how much must be visible [0..1]
  className?: string;
}> = ({ children, amount = 0.3, className }) => (
  <motion.div
    initial={{ y: 16, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true, amount }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

/***************************\
 * 6) Text By Character In *
\***************************/
export const AnimatedText: React.FC<{
  text: string;
  className?: string;
  delay?: number;
  interval?: number;
}> = ({ text, className, delay = 0, interval = 0.035 }) => {
  const chars = useMemo(() => text.split(""), [text]);
  return (
    <div className={"inline-flex flex-wrap " + (className ?? "")}
      aria-label={text}
      role="text"
    >
      {chars.map((c, i) => (
        <motion.span
          key={i}
          initial={{ y: `0.5em`, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: delay + i * interval, duration: 0.45 }}
          className="whitespace-pre"
        >
          {c}
        </motion.span>
      ))}
    </div>
  );
};

/***************************\
 * 7) 3D-ish Tilt On Hover  *
\***************************/
export const Tilt: React.FC<{
  children: React.ReactNode;
  max?: number; // deg
  className?: string;
}> = ({ children, max = 8, className }) => {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const trX = useSpring(rx, { stiffness: 200, damping: 20 });
  const trY = useSpring(ry, { stiffness: 200, damping: 20 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const px = (e.clientX - rect.left) / rect.width; // 0..1
        const py = (e.clientY - rect.top) / rect.height; // 0..1
        const rotY = (px - 0.5) * 2 * max; // -max..max
        const rotX = -(py - 0.5) * 2 * max;
        rx.set(rotX);
        ry.set(rotY);
      }}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      style={{ rotateX: trX, rotateY: trY, transformStyle: "preserve-3d" as any }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/************************\
 * 8) Route/Page Transition *
\************************/
export const PageTransition: React.FC<{ children: React.ReactNode }>= ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.35 }}
  >
    {children}
  </motion.div>
);

/******************************\
 * 9) Demo Page (default expo) *
\******************************/
const DemoCard: React.FC<{ title: string; body: string }>= ({ title, body }) => (
  <FloatingCard className="max-w-md">
    <h3 className="text-white text-lg font-semibold mb-2">{title}</h3>
    <p className="text-white/70 text-sm leading-relaxed">{body}</p>
  </FloatingCard>
);

const projects = [
  { title: "3D Tilt", body: "Subtle 3D feel on hover for project cards." },
  { title: "Stagger Reveal", body: "Clean entrance for lists and grids." },
  { title: "Magnetic CTA", body: "A playful call-to-action that reacts to the cursor." },
];

export default function PortfolioAnimationsKitDemo() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <HeroParallax
        title="Hi, I'm Jonnel — I build friendly, fast, animated UIs"
        subtitle="React • TypeScript • Tailwind • Framer Motion"
        imageUrl="/images/hero-texture.jpg" // optional, place under /public/images
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <AnimatedText text="Featured Projects" className="text-2xl md:text-3xl font-bold" />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Tilt>
            <DemoCard title={projects[0].title} body={projects[0].body} />
          </Tilt>
          <RevealOnScroll>
            <DemoCard title={projects[1].title} body={projects[1].body} />
          </RevealOnScroll>
          <FadeIn delay={0.2}>
            <DemoCard title={projects[2].title} body={projects[2].body} />
          </FadeIn>
        </div>

        <div className="mt-14">
          <h4 className="text-xl font-semibold">Tech I Love</h4>
          <StaggerList
            className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-white/80"
            items={["React", "TypeScript", "Tailwind", "Framer Motion", "Node.js", "Spring Boot", "Java 17", "Vercel"].map(
              (t) => (
                <div className="rounded-xl border border-white/10 px-4 py-2 text-center bg-white/5" key={t.toString()}>
                  {t}
                </div>
              )
            )}
          />
        </div>

        <div className="mt-16 flex justify-center">
          <MagneticButton className="from-fuchsia-500 to-pink-500">See More</MagneticButton>
        </div>
      </section>

      <footer className="px-6 py-10 text-center text-white/60">© {new Date().getFullYear()} Jonnel Almodal</footer>
    </div>
  );
}
