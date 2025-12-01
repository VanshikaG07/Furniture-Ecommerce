import React from 'react';
import { Link } from 'react-router-dom';
import { Construction, ArrowLeft } from 'lucide-react';

const ComingSoon = () => {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
            <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mb-8 animate-pulse">
                <Construction size={48} className="text-accent" strokeWidth={1.5} />
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                We Are Working On It
            </h1>
            <p className="text-gray-500 text-lg max-w-md mb-10 leading-relaxed">
                This page is currently under construction. We are crafting something special for you. Please check back soon!
            </p>
            <Link
                to="/"
                className="inline-flex items-center space-x-2 bg-primary text-white px-8 py-3 rounded-full hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
                <ArrowLeft size={20} />
                <span>Back to Home</span>
            </Link>
        </div>
    );
};

export default ComingSoon;
