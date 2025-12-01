import React from 'react';
import { Link } from 'react-router-dom';

const Collections = () => {
    const collections = [
        { id: 1, name: 'Summer Breeze', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 2, name: 'Urban Industrial', image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&q=80&w=800' },
        { id: 3, name: 'Minimalist Zen', image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=800' },
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-serif font-bold text-center mb-12">Curated Collections</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {collections.map((col) => (
                    <div key={col.id} className="group relative h-[500px] overflow-hidden rounded-2xl">
                        <img
                            src={col.image}
                            alt={col.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex flex-col items-center justify-center text-white">
                            <h2 className="text-3xl font-serif font-bold mb-4">{col.name}</h2>
                            <Link
                                to="/shop"
                                className="px-8 py-3 bg-white text-primary rounded-full hover:bg-accent hover:text-white transition-colors"
                            >
                                Explore Collection
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Collections;
