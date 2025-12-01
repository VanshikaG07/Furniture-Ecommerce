import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            clearCart();
            setLoading(false);
            alert('Order placed successfully!');
            navigate('/');
        }, 2000);
    };

    if (cartItems.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-serif font-bold mb-8">Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Form */}
                <div>
                    <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-4">
                            <h2 className="text-xl font-bold">Shipping Information</h2>
                            <div className="grid grid-cols-2 gap-4">
                                <input required type="text" placeholder="First Name" className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary" />
                                <input required type="text" placeholder="Last Name" className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary" />
                            </div>
                            <input required type="email" placeholder="Email Address" className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary" />
                            <input required type="text" placeholder="Address" className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary" />
                            <div className="grid grid-cols-2 gap-4">
                                <input required type="text" placeholder="City" className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary" />
                                <input required type="text" placeholder="Postal Code" className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary" />
                            </div>
                        </div>

                        <div className="space-y-4 pt-6">
                            <h2 className="text-xl font-bold">Payment Details</h2>
                            <input required type="text" placeholder="Card Number" className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary" />
                            <div className="grid grid-cols-2 gap-4">
                                <input required type="text" placeholder="MM/YY" className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary" />
                                <input required type="text" placeholder="CVC" className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary" />
                            </div>
                        </div>
                    </form>
                </div>

                {/* Summary */}
                <div>
                    <div className="bg-gray-50 p-6 rounded-2xl sticky top-24">
                        <h2 className="text-xl font-bold mb-6">Order Summary</h2>
                        <div className="space-y-4 mb-6 max-h-60 overflow-y-auto">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex justify-between items-center">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-12 h-12 bg-white rounded overflow-hidden">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">{item.name}</p>
                                            <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <span className="font-medium">${item.price * item.quantity}</span>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-gray-200 pt-4 space-y-2">
                            <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>${cartTotal + Math.round(cartTotal * 0.08)}</span>
                            </div>
                        </div>

                        <button
                            type="submit"
                            form="checkout-form"
                            disabled={loading}
                            className="w-full mt-6 bg-primary text-white py-4 rounded-xl hover:bg-accent transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Processing...' : 'Place Order'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
