import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Briefcase } from 'lucide-react';

const Experience = () => {
    return (
        <section id="experience" className="py-20 bg-slate-950 px-4">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-16 text-center bg-gradient-to-r from-electric-blue to-neon-purple bg-clip-text text-transparent"
                >
                    Work Experience
                </motion.h2>

                <div className="relative border-l-2 border-slate-800 ml-4 md:ml-0 md:pl-8 space-y-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        {/* Timeline Dot */}
                        <div className="absolute -left-[21px] md:-left-[41px] top-0 bg-slate-950 border-4 border-electric-blue w-5 h-5 rounded-full" />

                        <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-white/5 shadow-lg ml-6 md:ml-0">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-1">AI Engineer</h3>
                                    <div className="flex items-center text-electric-blue">
                                        <Briefcase size={16} className="mr-2" />
                                        <span className="font-semibold">Rubixe AI</span>
                                    </div>
                                </div>
                                <div className="flex items-center text-gray-400 mt-2 md:mt-0 bg-white/5 px-4 py-1 rounded-full text-sm">
                                    <Calendar size={14} className="mr-2" />
                                    Apr 2025 – Sep 2025
                                </div>
                            </div>

                            <ul className="space-y-3 text-gray-300 list-disc list-inside marker:text-neon-purple">
                                <li>Developed AI-powered news research tool using LangChain & OpenAI.</li>
                                <li>Implemented RAG pipeline with FAISS for efficient information retrieval.</li>
                                <li>Engineered text preprocessing workflows and integrated model evaluation metrics.</li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
