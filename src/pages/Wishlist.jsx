import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
    const { wishlist } = useUser();
    const { products } = useProducts();

    const wishlistProducts = products.filter(product => wishlist.includes(product.id));

    return (
        <div className="bg-background min-h-screen pt-10 pb-20">
            <div className="container mx-auto px-6">
                <div className="flex items-center space-x-4 mb-10">
                    <div className="p-3 bg-accent/10 rounded-full text-accent">
                        <Heart size={28} fill="currentColor" />
                    </div>
                    <h1 className="text-4xl font-serif font-bold text-primary">My Wishlist</h1>
                </div>

                {wishlistProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {wishlistProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white/50 backdrop-blur-sm rounded-3xl border border-white/60">
                        <Heart size={64} className="mx-auto text-gray-300 mb-6" />
                        <h2 className="text-2xl font-serif font-bold text-primary mb-3">Your wishlist is empty</h2>
                        <p className="text-gray-500 mb-8 max-w-md mx-auto">
                            Browse our collections and tap the heart icon to save your favorite items for later.
                        </p>
                        <Link
                            to="/shop"
                            className="inline-flex items-center space-x-2 bg-primary text-white px-8 py-3 rounded-full hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                        >
                            <span>Start Shopping</span>
                            <ArrowRight size={20} />
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Wishlist;
