'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { User } from 'lucide-react';

export default function Team() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="team" className="py-24">
            <div className="max-w-[1200px] mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Content */}
                    <motion.div
                        ref={ref}
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 font-[Poppins]">
                            Meet the <span className="text-[#FA00D0]">Founder</span>
                        </h2>
                        <p className="text-lg text-gray-400 italic leading-relaxed mb-8">
                            My vision is to connect influencers to the brands as the rise and growth of social media
                            will continue to be an outlet for marketing. We want to revolutionise the connection between
                            the brand and influencer by making a seamless transition from ideas to authentic and
                            relatable ads for your brand!
                        </p>
                        <h3 className="text-2xl font-semibold text-[#FA00D0] font-[Poppins]">Sherman Wong</h3>
                    </motion.div>

                    {/* Image Frame */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                        className="flex justify-center"
                    >
                        <div className="relative w-[350px] h-[450px] rounded-3xl overflow-hidden border-2 border-[#FA00D0] shadow-[0_30px_80px_rgba(250,0,208,0.2)]">
                            {/* Gradient Background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a]" />

                            {/* Decorative Circles */}
                            <div className="absolute top-[-50px] right-[-50px] w-[150px] h-[150px] bg-gradient-to-br from-[#FA00D0] to-[#FF4D8D] rounded-full opacity-30" />
                            <div className="absolute bottom-[-80px] left-[-80px] w-[200px] h-[200px] bg-gradient-to-br from-[#FA00D0] to-[#FF4D8D] rounded-full opacity-20" />

                            {/* Avatar Placeholder */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-32 h-32 bg-[#3a3a3a] rounded-full flex items-center justify-center">
                                    <User size={64} className="text-[#4a4a4a]" />
                                </div>
                            </div>

                            {/* Name Overlay */}
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1a1a1a] to-transparent p-6 pt-16">
                                <h4 className="text-2xl font-semibold text-center font-[Poppins]">Sherman Wong</h4>
                                <p className="text-[#FA00D0] text-center text-sm mt-1">Founder</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
