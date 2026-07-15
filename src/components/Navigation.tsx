"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Products", href: "#products" },
    { name: "Why SweetBaby", href: "#why" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        handleScroll();
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className="fixed inset-x-0 top-0 z-50">
            {/* Outer wrapper: full-bleed at top, shrinks into a centered floating pill once scrolled */}
            <div
                className={`mx-auto transition-all duration-500 ease-out ${scrolled ? "max-w-5xl px-4 pt-3" : "max-w-none px-0 pt-0"
                    }`}
            >
                <div
                    className={`flex items-center justify-between transition-all duration-500 ease-out ${scrolled
                            ? "h-20 rounded-full border border-blue-100 bg-white/70 px-6 shadow-xl shadow-blue-200/30 backdrop-blur-2xl"
                            : "h-20 rounded-none border-b border-[#FFE8F1] bg-white px-6 sm:px-10"
                        }`}
                >
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <Image
                            src="/sweetbaby_logo.png"
                            alt="SweetBaby"
                            width={180}
                            height={60}
                            priority
                            className={`w-auto transition-all duration-500 ${scrolled ? "h-9" : "h-11"}`}
                        />
                    </Link>

                    {/* Desktop */}
                    <nav className="hidden items-center gap-2 lg:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="rounded-full p-3 text-md font-semibold hover:text-bold text-gray-700 transition-colors duration-300 hover:text-blue-800"
                            >
                                {link.name}
                            </Link>
                        ))}

                        <Link
                            href="#shop"
                            className="ml-3 rounded-full bg-[#FEF22B] text-blue-900 px-6 py-2.5 text-md font-semibold shadow-lg transition-all hover:scale-105 hover:shadow-blue-300/40"
                        >
                            Shop Now
                        </Link>
                    </nav>

                    {/* Mobile */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen}
                        className="rounded-full bg-blue-50 p-2 text-blue-600 transition lg:hidden"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`overflow-hidden transition-all duration-300 lg:hidden ${isOpen ? "mt-3 max-h-[420px]" : "max-h-0"
                        } ${scrolled ? "" : "px-6 sm:px-10"}`}
                >
                    <div className="rounded-3xl bg-white p-5 shadow-2xl">
                        <div className="space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block rounded-2xl px-4 py-3 text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
                                >
                                    {link.name}
                                </Link>
                            ))}

                            <Link
                                href="#shop"
                                onClick={() => setIsOpen(false)}
                                className="mt-3 block rounded-2xl bg-linear-to-r from-blue-500 to-yellow-400 px-4 py-3 text-center font-semibold text-white"
                            >
                                Shop Now
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}