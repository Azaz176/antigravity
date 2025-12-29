'use client';

import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';

export default function About() {
    const ref = useRef(null);
    const phone1Ref = useRef<HTMLDivElement>(null);
    const phone2Ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    useEffect(() => {
        // Floating animation for phones
        if (phone1Ref.current) {
            gsap.to(phone1Ref.current, {
                y: 15,
                duration: 3,
                ease: 'power1.inOut',
                repeat: -1,
                yoyo: true,
            });
        }
        if (phone2Ref.current) {
            gsap.to(phone2Ref.current, {
                y: -15,
                duration: 3.5,
                ease: 'power1.inOut',
                repeat: -1,
                yoyo: true,
                delay: 0.5,
            });
        }
    }, []);

    return (
        <section id="about" className="py-24 relative overflow-hidden">
            {/* Glow Effect */}
            <div className="absolute top-1/2 left-[-200px] w-[500px] h-[500px] bg-[rgba(250,0,208,0.3)] rounded-full blur-[150px] -translate-y-1/2 pointer-events-none" />

            <div className="max-w-[1200px] mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Phone Mockups */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="relative h-[500px]"
                    >
                        {/* TikTok Phone */}
                        <div
                            ref={phone1Ref}
                            className="absolute top-0 left-0 w-[220px] h-[440px] bg-[#0f0f0f] rounded-[36px] border-[3px] border-[#333] p-2.5 shadow-2xl -rotate-[5deg] z-10"
                        >
                            <div className="w-full h-full bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] rounded-[26px] overflow-hidden">
                                <div className="p-5 text-center">
                                    <span className="text-sm font-semibold font-[Poppins]">TikTok</span>
                                </div>
                                <div className="flex-1 p-2.5 bg-gradient-to-b from-[#222] to-[#111]">
                                    <div className="absolute right-4 bottom-16 flex flex-col items-center gap-2.5 text-xs text-gray-400">
                                        <div className="text-xl">❤️</div>
                                        <span>1.2M</span>
                                        <div className="text-xl">💬</div>
                                        <span>4.5K</span>
                                        <div className="text-xl">🔗</div>
                                        <span>Share</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Instagram Phone */}
                        <div
                            ref={phone2Ref}
                            className="absolute bottom-0 right-0 w-[220px] h-[440px] bg-[#0f0f0f] rounded-[36px] border-[3px] border-[#333] p-2.5 shadow-2xl rotate-[5deg] z-0"
                        >
                            <div className="w-full h-full bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] rounded-[26px] overflow-hidden">
                                <div className="p-5 text-center">
                                    <span className="text-sm font-semibold font-[Poppins]">Instagram</span>
                                </div>
                                <div className="flex-1 p-2.5">
                                    {/* Gradient post */}
                                    <div className="h-[200px] bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] rounded-lg mb-2.5" />
                                    <div className="flex gap-4 text-lg">
                                        <span>❤️</span>
                                        <span>💬</span>
                                        <span>📤</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        ref={ref}
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                        className="relative z-10"
                    >
                        <span className="inline-block text-[#FA00D0] text-sm font-medium uppercase tracking-[2px] mb-4 font-[Poppins]">
                            About us
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-[Poppins]">
                            We are not just any{' '}
                            <span className="text-[#FA00D0]">influencer marketing</span> agency
                        </h2>
                        <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
                            <p>We have a unique approach to influencer marketing.</p>
                            <p>
                                By gathering the best influencers we know that can advertise products, we are able to tailor
                                the campaign to your needs.
                            </p>
                            <p>
                                We then hand pick the best for your campaign based on your goals and target audience.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
