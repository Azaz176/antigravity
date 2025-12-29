'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Instagram, Mail, ArrowRight, Loader2 } from 'lucide-react';

export default function Contact() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);

        setTimeout(() => setIsSubmitted(false), 3000);
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            {/* Glow Effect */}
            <div className="absolute bottom-[-200px] right-[-200px] w-[700px] h-[700px] bg-[rgba(250,0,208,0.4)] rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-[1200px] mx-auto px-6 relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="grid lg:grid-cols-2 gap-16"
                >
                    {/* Contact Info */}
                    <div>
                        <span className="inline-block text-[#FA00D0] text-sm font-medium uppercase tracking-[2px] mb-4 font-[Poppins]">
                            Getting Touch
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 font-[Poppins]">
                            Get connected with your <span className="text-[#FA00D0]">target audience</span> today!
                        </h2>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-4">
                                <Instagram className="text-[#FA00D0]" size={24} />
                                <a
                                    href="https://www.instagram.com/scs_digitalmedia/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-white transition-colors"
                                >
                                    scs_digitalmedia
                                </a>
                            </li>
                            <li className="flex items-center gap-4">
                                <Mail className="text-[#FA00D0]" size={24} />
                                <a
                                    href="mailto:admin@scsdigital.org"
                                    className="text-gray-400 hover:text-white transition-colors"
                                >
                                    admin@scsdigital.net
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Form */}
                    <motion.form
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >
                        <div className="grid sm:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="firstName" className="block text-sm font-medium text-gray-400 mb-2">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    id="firstName"
                                    name="firstName"
                                    required
                                    placeholder="Enter your name"
                                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#FA00D0] transition-colors"
                                />
                            </div>
                            <div>
                                <label htmlFor="lastName" className="block text-sm font-medium text-gray-400 mb-2">
                                    Last Name
                                </label>
                                <input
                                    type="text"
                                    id="lastName"
                                    name="lastName"
                                    placeholder="Enter your last name"
                                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#FA00D0] transition-colors"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                placeholder="Enter your email"
                                className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#FA00D0] transition-colors"
                            />
                        </div>

                        <div>
                            <label htmlFor="mobile" className="block text-sm font-medium text-gray-400 mb-2">
                                Mobile
                            </label>
                            <input
                                type="tel"
                                id="mobile"
                                name="mobile"
                                placeholder="Enter your mobile number"
                                className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#FA00D0] transition-colors"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full flex items-center justify-center gap-3 bg-[#FA00D0] text-white px-8 py-4 rounded-full font-semibold uppercase tracking-wider text-sm transition-all duration-300 hover:bg-[#d800b5] hover:-translate-y-0.5 hover:shadow-[0_6px_40px_rgba(250,0,208,0.5)] disabled:opacity-50 disabled:cursor-not-allowed font-[Poppins]"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    Submitting...
                                </>
                            ) : isSubmitted ? (
                                'Submitted!'
                            ) : (
                                <>
                                    Submit
                                    <ArrowRight size={18} />
                                </>
                            )}
                        </button>
                    </motion.form>
                </motion.div>
            </div>
        </section>
    );
}
