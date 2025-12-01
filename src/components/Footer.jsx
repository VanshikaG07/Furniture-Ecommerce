import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary text-white pt-20 pb-10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <Link to="/" className="text-3xl font-serif font-bold block">LuxeLiving</Link>
                        <p className="text-gray-400 leading-relaxed">
                            Crafting premium furniture for modern living spaces. We believe in quality, comfort, and sustainable design for every home.
                        </p>
                        <div className="flex space-x-4 pt-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-white transition-all duration-300">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-white transition-all duration-300">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-white transition-all duration-300">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-serif font-semibold mb-8 relative inline-block">
                            Quick Links
                            <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-accent"></span>
                        </h4>
                        <ul className="space-y-4">
                            <li><Link to="/shop" className="text-gray-400 hover:text-accent transition-colors flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" /> Shop All</Link></li>
                            <li><Link to="/collections" className="text-gray-400 hover:text-accent transition-colors flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" /> Collections</Link></li>
                            <li><Link to="/about" className="text-gray-400 hover:text-accent transition-colors flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" /> About Us</Link></li>
                            <li><Link to="/contact" className="text-gray-400 hover:text-accent transition-colors flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" /> Contact</Link></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 className="text-lg font-serif font-semibold mb-8 relative inline-block">
                            Support
                            <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-accent"></span>
                        </h4>
                        <ul className="space-y-4">
                            <li><Link to="/faq" className="text-gray-400 hover:text-accent transition-colors flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" /> FAQs</Link></li>
                            <li><Link to="/shipping" className="text-gray-400 hover:text-accent transition-colors flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" /> Shipping & Returns</Link></li>
                            <li><Link to="/terms" className="text-gray-400 hover:text-accent transition-colors flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" /> Terms & Conditions</Link></li>
                            <li><Link to="/privacy" className="text-gray-400 hover:text-accent transition-colors flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" /> Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-serif font-semibold mb-8 relative inline-block">
                            Contact Us
                            <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-accent"></span>
                        </h4>
                        <ul className="space-y-6">
                            <li className="flex items-start space-x-4 text-gray-400 group">
                                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-accent/20 group-hover:text-accent transition-colors">
                                    <MapPin size={20} />
                                </div>
                                <span className="mt-1">123 Furniture Ave, Design District, NY 10001</span>
                            </li>
                            <li className="flex items-center space-x-4 text-gray-400 group">
                                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-accent/20 group-hover:text-accent transition-colors">
                                    <Phone size={20} />
                                </div>
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center space-x-4 text-gray-400 group">
                                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-accent/20 group-hover:text-accent transition-colors">
                                    <Mail size={20} />
                                </div>
                                <span>hello@luxeliving.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} LuxeLiving. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
                        <Link to="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
