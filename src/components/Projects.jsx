import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code } from 'lucide-react';

const projectsData = [
    {
        title: "Chintan GPT",
        description: "Fine-tuned Llama 3.2 model to emulate DeepSeek-R1 reasoning using Unsloth & QLoRA.",
        link: "https://github.com/shubshub-bol/chintan_gpt.git",
        type: "Gen AI"
    },
    {
        title: "Ask AI YouTube Extension",
        description: "Serverless RAG system in-browser. Chrome Manifest V3, Gemini API, Vector Search. (500ms latency).",
        link: "https://github.com/shubshub-bol/Integrating-AI-feature-in-youtube-chrome-extension-",
        type: "RAG"
    },
    {
        title: "Thoughtful Chat Assistant",
        description: "Conversational AI with Custom Streamlit UI & 'Liquid Glass' theme. Powered by Gemini.",
        link: "https://github.com/shubshub-bol/thoughtful-chat-bot-",
        type: "Chatbot"
    },
    {
        title: "Personality Prediction",
        description: "Behavioral analysis model using Logistic Regression achieving 99% accuracy.",
        link: "https://github.com/shubshub-bol/personality_predication_model",
        type: "ML"
    },
    {
        title: "Flight Fare Prediction",
        description: "Price forecasting model developed at Rubixe using historical flight data.",
        link: "https://github.com/shubshub-bol/FlightFarePred",
        type: "ML"
    },
    {
        title: "Generative Art with Diffusion",
        description: "Neural network built from scratch using Keras/TensorFlow to generate images via noise reversal.",
        link: null, // No link provided in prompt
        type: "Deep Learning"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-slate-950 px-4">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-16 text-center bg-gradient-to-r from-electric-blue to-neon-purple bg-clip-text text-transparent"
                >
                    Featured Projects
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projectsData.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-white/5 hover:border-electric-blue/50 hover:shadow-[0_0_20px_rgba(41,216,255,0.1)] transition-all duration-300 group flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-3 bg-white/5 rounded-lg text-electric-blue group-hover:text-white group-hover:bg-electric-blue transition-colors">
                                        <Code size={24} />
                                    </div>
                                    {project.link && (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-gray-400 hover:text-white transition-colors"
                                        >
                                            <Github size={20} />
                                        </a>
                                    )}
                                </div>

                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-electric-blue transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                                    {project.description}
                                </p>
                            </div>

                            <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
                                <span className="text-xs font-semibold text-neon-purple px-2 py-1 bg-neon-purple/10 rounded">
                                    {project.type}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
