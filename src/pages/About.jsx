import React from 'react';

const About = () => {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-3xl mx-auto text-center space-y-8">
                <h1 className="text-4xl font-serif font-bold">About LuxeLiving</h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                    At LuxeLiving, we believe that your home should be a sanctuary.
                    Founded in 2024, our mission is to bring premium, sustainable, and
                    beautifully designed furniture to homes across the globe.
                </p>
                <img
                    src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=1200"
                    alt="Our Studio"
                    className="w-full rounded-2xl shadow-lg my-12"
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                    <div>
                        <h3 className="text-xl font-bold mb-4">Quality Craftsmanship</h3>
                        <p className="text-gray-600">We work with skilled artisans who take pride in every stitch and joint.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-4">Sustainable Materials</h3>
                        <p className="text-gray-600">Our wood is responsibly sourced and our fabrics are eco-friendly.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-4">Modern Design</h3>
                        <p className="text-gray-600">Timeless aesthetics that blend seamlessly with modern living.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
