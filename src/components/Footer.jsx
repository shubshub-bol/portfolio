import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="contact" className="bg-slate-950 border-t border-white/10 pt-16 pb-8 px-4">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

                <div className="text-center md:text-left">
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-electric-blue to-neon-purple bg-clip-text text-transparent mb-4">
                        Shubham Yadav
                    </h3>
                    <p className="text-gray-400 mb-6">
                        Building intelligent systems for the future.
                    </p>
                    <div className="flex justify-center md:justify-start space-x-4">
                        <a href="https://github.com/shubshub-bol" className="text-gray-400 hover:text-white transition-colors">
                            <Github size={24} />
                        </a>
                        <a href="https://www.linkedin.com/in/shubham-yadav-ds/" className="text-gray-400 hover:text-white transition-colors">
                            <Linkedin size={24} />
                        </a>
                        <a href="mailto:sy247792@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                            <Mail size={24} />
                        </a>
                    </div>
                </div>

                <div className="text-center md:text-left">
                    <h4 className="text-xl font-bold text-white mb-6">Contact Info</h4>
                    <ul className="space-y-4 text-gray-400">
                        <li className="flex items-center justify-center md:justify-start gap-3">
                            <Mail size={18} className="text-electric-blue" />
                            <a href="mailto:sy247792@gmail.com" className="hover:text-white transition-colors">
                                sy247792@gmail.com
                            </a>
                        </li>
                        <li className="flex items-center justify-center md:justify-start gap-3">
                            <Phone size={18} className="text-electric-blue" />
                            <span>+91 7047749505</span>
                        </li>
                        <li className="flex items-center justify-center md:justify-start gap-3">
                            <MapPin size={18} className="text-electric-blue" />
                            <span>Bangalore, Karnataka</span>
                        </li>
                    </ul>
                </div>

                <div className="text-center md:text-left">
                    <h4 className="text-xl font-bold text-white mb-6">Quick Links</h4>
                    <ul className="space-y-2 text-gray-400">
                        <li><a href="#about" className="hover:text-electric-blue transition-colors">About Me</a></li>
                        <li><a href="#projects" className="hover:text-electric-blue transition-colors">Projects</a></li>
                        <li><a href="#skills" className="hover:text-electric-blue transition-colors">Skills</a></li>
                        <li><a href="#experience" className="hover:text-electric-blue transition-colors">Experience</a></li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/5 pt-8 text-center text-gray-500 text-sm">
                <p className="flex items-center justify-center gap-1">
                    Made with <Heart size={14} className="text-red-500 fill-red-500" /> by Shubham Yadav © 2025
                </p>
            </div>
        </footer>
    );
};

export default Footer;
