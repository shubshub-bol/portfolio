import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen } from 'lucide-react';

const Certifications = () => {
    const certifications = [
        "Oracle Certified Gen AI Professional (2025)",
        "NASSCOM Data Science (2025)",
        "IABAC Data Analysis (2025)"
    ];

    const education = [
        "B.Tech in ECE (Bansal Institute, 2018-2022)"
    ];

    return (
        <section className="py-20 bg-slate-950 px-4">
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">

                {/* Certifications */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="flex items-center gap-3 mb-8 justify-center md:justify-start">
                        <Award className="text-electric-blue" size={32} />
                        <h2 className="text-2xl md:text-3xl font-bold text-white">Certifications</h2>
                    </div>
                    <div className="space-y-4">
                        {certifications.map((cert, index) => (
                            <div key={index} className="bg-slate-900/50 backdrop-blur-sm p-4 rounded-lg border border-white/5 hover:border-electric-blue/30 transition-all">
                                <p className="text-gray-300 font-medium">{cert}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Education */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="flex items-center gap-3 mb-8 justify-center md:justify-start">
                        <BookOpen className="text-neon-purple" size={32} />
                        <h2 className="text-2xl md:text-3xl font-bold text-white">Education</h2>
                    </div>
                    <div className="space-y-4">
                        {education.map((edu, index) => (
                            <div key={index} className="bg-slate-900/50 backdrop-blur-sm p-4 rounded-lg border border-white/5 hover:border-neon-purple/30 transition-all">
                                <p className="text-gray-300 font-medium">{edu}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Certifications;
