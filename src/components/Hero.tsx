'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
    const sphereRef = useRef<HTMLDivElement>(null);
    const triangleRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Floating animation for the sphere
        if (sphereRef.current) {
            gsap.to(sphereRef.current, {
                y: 20,
                duration: 3,
                ease: 'power1.inOut',
                repeat: -1,
                yoyo: true,
            });
        }

        // Floating animation for the triangle
        if (triangleRef.current) {
            gsap.to(triangleRef.current, {
                y: -15,
                duration: 2.5,
                ease: 'power1.inOut',
                repeat: -1,
                yoyo: true,
            });
        }
    }, []);

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden"
            style={{
                backgroundImage: 'url(/home_hero_bg.jpeg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center right',
                backgroundRepeat: 'no-repeat',
            }}
        >
            {/* Pink Sphere */}
            <div
                ref={sphereRef}
                className="absolute bottom-[-80px] right-[5%] w-[250px] h-[250px] bg-[#FA00D0] rounded-full glow-accent z-0"
            />

            {/* Triangle Decoration */}
            <div
                ref={triangleRef}
                className="absolute top-[40%] right-[35%] w-0 h-0 z-0"
                style={{
                    borderLeft: '8px solid transparent',
                    borderRight: '8px solid transparent',
                    borderTop: '14px solid #FA00D0',
                }}
            />

            <div className="max-w-[1200px] mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="max-w-[800px]"
                >
                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold leading-tight mb-6 font-[Poppins]">
                        Connecting{' '}
                        <span className="text-[#FA00D0]">brands</span>
                        {' '}to their target audience.
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                        className="text-lg md:text-xl text-gray-400 mb-10"
                    >
                        We bridge the gap between brands and influencers!
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                    >
                        <Link
                            href="#contact"
                            className="inline-flex items-center gap-3 bg-[#FA00D0] text-white px-8 py-4 rounded-full font-semibold uppercase tracking-wider text-sm transition-all duration-300 hover:bg-[#d800b5] hover:-translate-y-0.5 hover:shadow-[0_6px_40px_rgba(250,0,208,0.5)] font-[Poppins]"
                        >
                            Get in touch
                            <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
