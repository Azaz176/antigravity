'use client';

import { useRef } from 'react';
import { motion, useInView, Variants } from 'framer-motion';
import { Users, Activity, Globe, MapPin } from 'lucide-react';

const stats = [
    {
        icon: Users,
        number: '50M+',
        label: 'combined followers across all social media',
    },
    {
        icon: Activity,
        number: 'All Platforms',
        label: 'Influencers across all platforms and niches',
    },
    {
        icon: Globe,
        number: '300+',
        label: 'A network of hand picked influencers',
    },
    {
        icon: MapPin,
        number: 'Global',
        label: 'US, UK and Australia based',
    },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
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

export default function Stats() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="what" className="py-24 relative">
            <div className="max-w-[1200px] mx-auto px-6">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    variants={containerVariants}
                    className="max-w-[800px] mb-16"
                >
                    <motion.span
                        variants={itemVariants}
                        className="inline-block text-[#FA00D0] text-sm font-medium uppercase tracking-[2px] mb-4 font-[Poppins]"
                    >
                        Want to level up today?
                    </motion.span>
                    <motion.h2
                        variants={itemVariants}
                        className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-[Poppins]"
                    >
                        We are the <span className="text-[#FA00D0]">number 1</span> influencer marketing solution
                    </motion.h2>
                    <motion.p variants={itemVariants} className="text-gray-400 text-lg leading-relaxed">
                        by helping you get the most out of influencer marketing with our expertise and knowledge of the
                        social media space. With our fully customisable campaigns you are able to have full control over
                        all aspects of your influencer marketing strategy!
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    variants={containerVariants}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ y: -4, borderColor: 'rgba(250, 0, 208, 0.3)' }}
                            className="relative bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8 overflow-hidden group transition-all duration-300"
                        >
                            {/* Top accent line on hover */}
                            <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#FA00D0] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            <div className="text-[#FA00D0] mb-5">
                                <stat.icon size={48} strokeWidth={1.5} />
                            </div>

                            <h3 className="text-3xl font-bold mb-2 font-[Poppins]">
                                {stat.number.includes('+') ? (
                                    <>
                                        {stat.number.replace('+', '')}
                                        <span className="text-[#FA00D0]">+</span>
                                    </>
                                ) : (
                                    stat.number
                                )}
                            </h3>

                            <p className="text-gray-400 text-sm">{stat.label}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
