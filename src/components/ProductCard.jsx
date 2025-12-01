import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { wishlist, toggleWishlist } = useUser();

    return (
        <div className="group relative bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
            {/* Image Container */}
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            addToCart(product);
                        }}
                        className="w-full bg-white/90 backdrop-blur-md text-primary py-3 rounded-full font-medium hover:bg-accent hover:text-white transition-all duration-300 shadow-lg transform translate-y-4 group-hover:translate-y-0"
                    >
                        Add to Cart
                    </button>
                </div>

                {/* Wishlist Button */}
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        toggleWishlist(product.id);
                    }}
                    className={`absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-3 rounded-full transition-colors shadow-sm opacity-0 group-hover:opacity-100 transform translate-y-[-10px] group-hover:translate-y-0 duration-300 delay-75 ${wishlist.includes(product.id) ? 'text-accent bg-white' : 'text-primary hover:bg-accent hover:text-white'
                        }`}
                    title={wishlist.includes(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                >
                    <Heart size={20} fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
                </button>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col space-y-2">
                    {product.new && (
                        <span className="bg-primary/90 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                            New
                        </span>
                    )}
                    {product.discount && (
                        <span className="bg-success/90 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                            -{product.discount}%
                        </span>
                    )}
                </div>
            </div>

            {/* Product Info */}
            <div className="p-6 bg-white">
                <div className="flex justify-between items-start mb-2">
                    <p className="text-xs text-secondary font-medium uppercase tracking-wider">{product.category.replace('-', ' ')}</p>
                    <div className="flex items-center space-x-1">
                        <Star size={12} className="text-yellow-400 fill-current" />
                        <span className="text-xs text-gray-400 font-medium">{product.rating}</span>
                    </div>
                </div>
                <Link to={`/product/${product.id}`} className="block group-hover:text-accent transition-colors duration-300">
                    <h3 className="text-lg font-serif font-bold text-primary mb-2 truncate">{product.name}</h3>
                </Link>
                <div className="flex items-center justify-between mt-4">
                    <span className="text-xl font-medium text-primary">${product.price}</span>
                    <button className="text-sm text-gray-400 hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-0.5">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
