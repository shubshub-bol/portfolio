import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20 bg-slate-950 px-4">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center bg-gradient-to-r from-electric-blue to-neon-purple bg-clip-text text-transparent">
                        About Me
                    </h2>

                    <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-white/5 shadow-xl">
                        <p className="text-gray-300 text-lg leading-relaxed mb-6">
                            I am an AI Developer with a strong foundation in Machine Learning, NLP, and Generative AI.
                            My expertise lies in building end-to-end AI solutions, RAG pipelines, and Agentic AI frameworks.
                        </p>
                        <p className="text-gray-300 text-lg leading-relaxed">
                            I am passionate about transforming innovative ideas into scalable, production-ready AI applications that solve real-world problems.
                            With a deep understanding of LLMs and modern AI architectures, I strive to push the boundaries of what's possible with artificial intelligence.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
