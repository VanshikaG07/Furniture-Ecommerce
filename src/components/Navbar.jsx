import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, Search, User, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import { useProducts } from '../context/ProductContext';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { cartCount } = useCart();
    const { user } = useUser();
    const location = useLocation();

    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { products } = useProducts();

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
        { name: 'Collections', path: '/collections' },
        { name: 'About', path: '/about' },
    ];

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <>
            <nav
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled
                        ? 'bg-white/80 backdrop-blur-lg shadow-sm py-3'
                        : 'bg-transparent py-6'
                    }`}
            >
                <div className="container mx-auto px-6 flex justify-between items-center">
                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-primary"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    {/* Logo */}
                    <Link to="/" className="text-2xl font-serif font-bold text-primary tracking-tight">
                        LuxeLiving.
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-sm font-medium tracking-wide hover:text-accent transition-colors ${location.pathname === link.path ? 'text-accent' : 'text-primary'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Icons */}
                    <div className="flex items-center space-x-5">
                        <button
                            className="text-primary hover:text-accent transition-colors"
                            onClick={() => setIsSearchOpen(true)}
                        >
                            <Search size={20} strokeWidth={1.5} />
                        </button>
                        <Link to="/wishlist" className="text-primary hover:text-accent transition-colors hidden sm:block">
                            <Heart size={20} strokeWidth={1.5} />
                        </Link>
                        <Link to="/cart" className="text-primary hover:text-accent transition-colors relative">
                            <ShoppingBag size={20} strokeWidth={1.5} />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        <Link to={user ? "/account" : "/login"} className="text-primary hover:text-accent transition-colors hidden sm:block">
                            <User size={20} strokeWidth={1.5} />
                        </Link>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                <div
                    className={`fixed inset-0 bg-white z-40 transform transition-transform duration-300 ease-in-out md:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
                        }`}
                    style={{ top: '60px' }}
                >
                    <div className="flex flex-col p-8 space-y-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="text-2xl font-serif font-medium text-primary border-b border-gray-100 pb-4"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-4 flex flex-col space-y-4">
                            <Link to="/wishlist" className="flex items-center space-x-3 text-lg text-gray-600">
                                <Heart size={20} /> <span>Wishlist</span>
                            </Link>
                            <Link to={user ? "/account" : "/login"} className="flex items-center space-x-3 text-lg text-gray-600">
                                <User size={20} /> <span>{user ? 'Account' : 'Login'}</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Search Overlay */}
            {isSearchOpen && (
                <div className="fixed inset-0 z-[60] bg-white/95 backdrop-blur-xl animate-fade-in">
                    <div className="container mx-auto px-6 py-8">
                        <div className="flex justify-end mb-8">
                            <button
                                onClick={() => setIsSearchOpen(false)}
                                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <X size={32} className="text-primary" />
                            </button>
                        </div>

                        <div className="max-w-3xl mx-auto">
                            <input
                                type="text"
                                placeholder="Search for furniture..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                autoFocus
                                className="w-full text-4xl md:text-5xl font-serif font-bold text-primary placeholder-gray-300 bg-transparent border-b-2 border-gray-100 focus:border-accent outline-none pb-4 transition-colors"
                            />

                            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-h-[60vh] overflow-y-auto pr-4">
                                {searchQuery && filteredProducts.map(product => (
                                    <Link
                                        key={product.id}
                                        to={`/product/${product.id}`}
                                        onClick={() => setIsSearchOpen(false)}
                                        className="flex items-center space-x-4 group p-4 rounded-xl hover:bg-gray-50 transition-colors"
                                    >
                                        <img src={product.image} alt={product.name} className="w-20 h-20 object-cover rounded-lg" />
                                        <div>
                                            <h4 className="font-serif font-bold text-lg text-primary group-hover:text-accent transition-colors">{product.name}</h4>
                                            <p className="text-gray-500">${product.price}</p>
                                        </div>
                                    </Link>
                                ))}
                                {searchQuery && filteredProducts.length === 0 && (
                                    <p className="text-gray-400 text-lg">No products found matching "{searchQuery}"</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
