import { motion } from "framer-motion";
import { useState } from "react";

const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 h-screen w-20 bg-[#1a1a2e] flex flex-col items-center py-10 shadow-lg z-50">
            {navItems.map((item, index) => (
                <motion.a
                    key={item.name}
                    href={item.href}
                    className="text-white mb-8 text-sm hover:scale-110 transition"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                >
                    {item.name}
                </motion.a>
            ))}
        </nav>
    );
}