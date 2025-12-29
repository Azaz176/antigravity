'use client';

import { useRef } from 'react';
import { motion, useInView, Variants } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const partners = [
    { name: 'Surfshark', color: '#00D4AA' },
    { name: 'Skillshare', color: '#00FF84' },
    { name: 'Purito', color: '#FFFFFF' },
    { name: 'NordVPN', color: '#4687FF' },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: 'easeOut' },
    },
};

export default function Partners() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section className="py-24 text-center">
            <div className="max-w-[1200px] mx-auto px-6">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    variants={containerVariants}
                >
                    <motion.span
                        variants={itemVariants}
                        className="inline-block text-[#FA00D0] text-sm font-medium uppercase tracking-[2px] mb-4 font-[Poppins]"
                    >
                        Proven Success
                    </motion.span>
                    <motion.h2
                        variants={itemVariants}
                        className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 font-[Poppins]"
                    >
                        Previous <span className="text-[#FA00D0]">Partners</span>
                    </motion.h2>

                    <motion.div
                        variants={containerVariants}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
                    >
                        {partners.map((partner, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                whileHover={{ scale: 1.02, borderColor: 'rgba(250, 0, 208, 0.3)' }}
                                className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-10 flex items-center justify-center min-h-[120px] transition-all duration-300 hover:bg-[#222222]"
                            >
                                <span
                                    className="text-xl font-semibold font-[Poppins]"
                                    style={{ color: partner.color }}
                                >
                                    {partner.name}
                                </span>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <Link
                            href="#contact"
                            className="inline-flex items-center gap-3 bg-[#FA00D0] text-white px-8 py-4 rounded-full font-semibold uppercase tracking-wider text-sm transition-all duration-300 hover:bg-[#d800b5] hover:-translate-y-0.5 hover:shadow-[0_6px_40px_rgba(250,0,208,0.5)] font-[Poppins]"
                        >
                            Connect today!
                            <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
