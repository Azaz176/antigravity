'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About Us' },
    { href: '#what', label: 'What Can We Do' },
    { href: '#why', label: 'Why Us' },
    { href: '#team', label: 'Our Team' },
    { href: '#contact', label: 'Contact Us' },
];

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Update active section based on scroll position
            const sections = navLinks.map(link => link.href.replace('#', ''));
            for (const section of sections.reverse()) {
                const element = document.getElementById(section);
                if (element && window.scrollY >= element.offsetTop - 100) {
                    setActiveSection(section);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (href: string) => {
        setIsMobileMenuOpen(false);
        const element = document.querySelector(href);
        element?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <header
            className={`fixed top-0 left-0 w-full h-20 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#181818]/90 backdrop-blur-xl border-b border-[#2a2a2a]' : ''
                }`}
        >
            <div className="max-w-[1200px] mx-auto px-6 h-full flex items-center justify-between">
                {/* Logo */}
                <Link href="#home" className="flex items-center gap-1 text-2xl font-bold font-[Poppins]">
                    <span className="text-white">SCS</span>
                    <span className="text-[#FA00D0]">Digital</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <button
                            key={link.href}
                            onClick={() => handleNavClick(link.href)}
                            className={`relative text-sm font-medium transition-colors duration-300 font-[Poppins] ${activeSection === link.href.replace('#', '')
                                    ? 'text-white'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            {link.label}
                            {activeSection === link.href.replace('#', '') && (
                                <motion.div
                                    layoutId="activeNav"
                                    className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#FA00D0]"
                                />
                            )}
                        </button>
                    ))}
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="lg:hidden p-2 text-white"
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="absolute top-20 left-0 w-full bg-[#181818]/95 backdrop-blur-xl border-b border-[#2a2a2a] lg:hidden"
                        >
                            <nav className="flex flex-col p-6 gap-4">
                                {navLinks.map((link) => (
                                    <button
                                        key={link.href}
                                        onClick={() => handleNavClick(link.href)}
                                        className={`text-left py-2 text-lg font-medium transition-colors font-[Poppins] ${activeSection === link.href.replace('#', '')
                                                ? 'text-[#FA00D0]'
                                                : 'text-gray-400 hover:text-white'
                                            }`}
                                    >
                                        {link.label}
                                    </button>
                                ))}
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
}
