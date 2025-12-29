'use client';

import { useRef } from 'react';
import { motion, useInView, Variants } from 'framer-motion';
import { Users, Clock, BarChart3 } from 'lucide-react';

const reasons = [
    {
        icon: Users,
        title: 'Network of 300+ influencers',
        description:
            'Our network has a reach of over 50 million followers which spans across multiple platforms along with a wide variety of creators ensuring you have endless options.',
    },
    {
        icon: Clock,
        title: 'You have full control',
        description:
            'We will tailor the campaign to match your goals by hand picking the best influencers we see fit for your business.',
    },
    {
        icon: BarChart3,
        title: 'Bigger social media presence',
        description:
            'We have influencers in the fitness, wellness and lifestyle niches. This means that you have the choice who you want to put your product in front of.',
    },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 },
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

export default function WhyUs() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="why" className="py-24 relative text-center overflow-hidden">
            {/* Glow Effect */}
            <div className="absolute top-0 right-[-300px] w-[600px] h-[600px] bg-[rgba(250,0,208,0.3)] rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-[1200px] mx-auto px-6 relative z-10">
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
                        Why Us
                    </motion.span>
                    <motion.h2
                        variants={itemVariants}
                        className="text-3xl md:text-4xl lg:text-5xl font-bold mb-16 font-[Poppins]"
                    >
                        We are the <span className="text-[#FA00D0]">solution</span> to your influencer marketing problems.
                    </motion.h2>

                    <motion.div
                        variants={containerVariants}
                        className="grid md:grid-cols-3 gap-8"
                    >
                        {reasons.map((reason, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                whileHover={{ y: -8, borderColor: 'rgba(250, 0, 208, 0.3)' }}
                                className="relative bg-[#1a1a1a] border border-[#2a2a2a] rounded-[20px] p-10 text-left transition-all duration-300 group"
                            >
                                {/* Top accent line on hover */}
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60px] h-0.5 bg-[#FA00D0] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                <div className="w-14 h-14 bg-[rgba(250,0,208,0.1)] rounded-xl flex items-center justify-center mb-6 text-[#FA00D0]">
                                    <reason.icon size={28} />
                                </div>

                                <h3 className="text-xl font-semibold mb-4 font-[Poppins]">{reason.title}</h3>
                                <p className="text-gray-400 text-[15px] leading-relaxed">{reason.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
