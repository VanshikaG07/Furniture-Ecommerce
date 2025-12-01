import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Truck, Shield, ArrowLeft, Star } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getProduct } = useProducts();
    const { addToCart } = useCart();
    const product = getProduct(id);

    const [quantity, setQuantity] = useState(1);
    const [activeImage, setActiveImage] = useState(0);

    if (!product) {
        return <div className="p-10 text-center">Product not found</div>;
    }

    // Mock multiple images
    const images = [
        product.image,
        'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=800', // Generic detail shot
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800', // Generic room shot
    ];

    const handleAddToCart = () => {
        addToCart(product, quantity);
        // Optional: Show toast
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center text-gray-500 hover:text-primary mb-8 transition-colors"
            >
                <ArrowLeft size={20} className="mr-2" /> Back to Shop
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Image Gallery */}
                <div className="space-y-4">
                    <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
                        <img
                            src={images[activeImage]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        {images.map((img, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveImage(index)}
                                className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${activeImage === index ? 'border-primary' : 'border-transparent hover:border-gray-200'}`}
                            >
                                <img src={img} alt="" className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div className="space-y-8">
                    <div>
                        <div className="flex items-center space-x-2 text-yellow-400 mb-2">
                            <Star fill="currentColor" size={16} />
                            <span className="text-primary font-medium">{product.rating}</span>
                            <span className="text-gray-400 text-sm">(128 reviews)</span>
                        </div>
                        <h1 className="text-4xl font-serif font-bold text-primary mb-2">{product.name}</h1>
                        <p className="text-2xl font-medium text-accent">${product.price}</p>
                    </div>

                    <p className="text-gray-600 leading-relaxed">
                        {product.description} Crafted with precision and care, this piece exemplifies modern luxury.
                        The {product.material} construction ensures durability while maintaining a sophisticated aesthetic.
                    </p>

                    <div className="space-y-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center justify-between">
                            <span className="font-medium">Material</span>
                            <span className="text-gray-600">{product.material}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="font-medium">Category</span>
                            <span className="text-gray-600 capitalize">{product.category.replace('-', ' ')}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="font-medium">Estimated Delivery</span>
                            <span className="text-gray-600">3-5 Business Days</span>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4 pt-6">
                        <div className="flex items-center border border-gray-200 rounded-full">
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="px-4 py-2 hover:bg-gray-50 rounded-l-full transition-colors"
                            >
                                -
                            </button>
                            <span className="w-12 text-center font-medium">{quantity}</span>
                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                className="px-4 py-2 hover:bg-gray-50 rounded-r-full transition-colors"
                            >
                                +
                            </button>
                        </div>
                        <button
                            onClick={handleAddToCart}
                            className="flex-1 bg-primary text-white py-3 px-8 rounded-full hover:bg-accent transition-colors flex items-center justify-center space-x-2"
                        >
                            <ShoppingCart size={20} />
                            <span>Add to Cart</span>
                        </button>
                        <button className="p-3 border border-gray-200 rounded-full hover:bg-gray-50 text-gray-400 hover:text-red-500 transition-colors">
                            <Heart size={20} />
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-8">
                        <div className="flex items-center space-x-3 text-sm text-gray-500">
                            <Truck size={20} />
                            <span>Free Shipping</span>
                        </div>
                        <div className="flex items-center space-x-3 text-sm text-gray-500">
                            <Shield size={20} />
                            <span>2 Year Warranty</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
