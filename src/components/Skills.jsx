import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
    {
        category: "Gen AI & LLM",
        skills: ["LangChain", "LlamaIndex", "OpenAI API", "RAG", "Prompt Engineering", "Fine-tuning", "Agentic AI", "MCP"]
    },
    {
        category: "Languages",
        skills: ["Python", "SQL", "R"]
    },
    {
        category: "ML & Deep Learning",
        skills: ["TensorFlow", "PyTorch", "Scikit-learn", "XGBoost", "Deep Learning"]
    },
    {
        category: "MLOps & Cloud",
        skills: ["Docker", "Kubernetes", "AWS SageMaker", "MLflow", "LLMOps"]
    },
    {
        category: "Databases",
        skills: ["Chroma", "FAISS", "Pinecone", "MySQL", "PostgreSQL"]
    }
];

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-slate-950 relative overflow-hidden px-4">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-16 text-center bg-gradient-to-r from-electric-blue to-neon-purple bg-clip-text text-transparent"
                >
                    Technical Skills
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillsData.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-white/5 hover:border-electric-blue/30 transition-colors duration-300"
                        >
                            <h3 className="text-xl font-semibold text-electric-blue mb-4 border-b border-white/10 pb-2">
                                {category.category}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, idx) => (
                                    <span
                                        key={idx}
                                        className="px-3 py-1 bg-white/5 rounded-full text-sm text-gray-300 hover:bg-electric-blue/10 hover:text-electric-blue transition-colors cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
