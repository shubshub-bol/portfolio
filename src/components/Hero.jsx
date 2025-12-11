import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';

const TypewriterText = ({ texts }) => {
    const [textIndex, setTextIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentFullText = texts[textIndex];
        const typeSpeed = isDeleting ? 50 : 100;

        const timer = setTimeout(() => {
            if (!isDeleting && displayText === currentFullText) {
                setTimeout(() => setIsDeleting(true), 2000);
            } else if (isDeleting && displayText === '') {
                setIsDeleting(false);
                setTextIndex((prev) => (prev + 1) % texts.length);
            } else {
                setDisplayText(
                    currentFullText.substring(0, displayText.length + (isDeleting ? -1 : 1))
                );
            }
        }, typeSpeed);

        return () => clearTimeout(timer);
    }, [displayText, isDeleting, textIndex, texts]);

    return (
        <span className="text-electric-blue">
            {displayText}
            <span className="animate-pulse">|</span>
        </span>
    );
};

const Hero = () => {
    return (
        <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-electric-blue/20 rounded-full blur-[100px] animate-blob" />
                <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-neon-purple/20 rounded-full blur-[100px] animate-blob animation-delay-2000" />
            </div>

            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-xl md:text-2xl text-gray-400 mb-4 font-light">
                        Hello, I'm
                    </h2>
                    <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent mb-6">
                        Shubham Yadav
                    </h1>
                    <h2 className="text-2xl md:text-4xl font-semibold text-gray-300 mb-8 h-12">
                        I am <TypewriterText texts={["Building Agentic AI", "Fine-tuning LLMs", "Architecting RAG Systems"]} />
                    </h2>

                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                        Data Scientist & Generative AI Engineer transforming innovative ideas into scalable, production-ready AI applications.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href="#projects"
                            className="px-8 py-3 rounded-full bg-electric-blue/10 text-electric-blue border border-electric-blue/20 hover:bg-electric-blue/20 hover:scale-105 transition-all duration-300 flex items-center gap-2 group"
                        >
                            View Projects
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-3 rounded-full bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:scale-105 transition-all duration-300 flex items-center gap-2"
                        >
                            Contact Me
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
