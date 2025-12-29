'use client';

import Link from 'next/link';
import { Instagram, Mail } from 'lucide-react';

const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About Us' },
    { href: '#what', label: 'What Can We Do' },
    { href: '#why', label: 'Why Us' },
    { href: '#team', label: 'Our Team' },
    { href: '#contact', label: 'Contact Us' },
];

export default function Footer() {
    return (
        <footer className="bg-[#0f0f0f] border-t border-[#2a2a2a] py-12">
            <div className="max-w-[1200px] mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                    {/* Social Links */}
                    <div className="space-y-4">
                        <a
                            href="https://www.instagram.com/scs_digitalmedia/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 text-gray-400 hover:text-[#FA00D0] transition-colors"
                        >
                            <Instagram size={20} />
                            scs_digitalmedia
                        </a>
                        <a
                            href="mailto:admin@scsdigital.org"
                            className="flex items-center gap-3 text-gray-400 hover:text-[#FA00D0] transition-colors"
                        >
                            <Mail size={20} />
                            admin@scsdigital.net
                        </a>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-gray-400 hover:text-white transition-colors text-sm"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Copyright */}
                <div className="border-t border-[#2a2a2a] pt-8 text-center text-gray-500 text-sm">
                    <p>
                        Powered by{' '}
                        <a
                            href="https://www.techvoot.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#FA00D0] hover:underline"
                        >
                            Techvoot Solutions
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
