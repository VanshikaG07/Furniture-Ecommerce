import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Truck, Clock } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { categories } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home = () => {
    const { products } = useProducts();
    const featuredProducts = products.filter(p => p.featured).slice(0, 4);

    return (
        <div className="bg-background min-h-screen">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
                        alt="Modern Living Room"
                        className="w-full h-full object-cover animate-fade-in"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent"></div>
                </div>

                <div className="container mx-auto px-6 relative z-10 pt-20">
                    <div className="max-w-3xl text-white space-y-8 animate-fade-in-up">
                        <span className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold tracking-[0.2em] uppercase rounded-full">
                            New Collection 2024
                        </span>
                        <h1 className="text-6xl md:text-8xl font-serif font-bold leading-tight tracking-tight">
                            Design Your <br />
                            <span className="italic font-light text-white/90">Sanctuary</span>
                        </h1>
                        <p className="text-gray-100 text-lg md:text-xl max-w-lg leading-relaxed font-light">
                            Curated furniture that blends timeless elegance with modern comfort. Create a space that feels truly yours.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 pt-4">
                            <Link
                                to="/shop"
                                className="inline-flex justify-center items-center space-x-3 bg-accent text-white px-10 py-4 rounded-full hover:bg-accent/90 transition-all duration-300 font-medium shadow-glow hover:shadow-lg hover:-translate-y-1"
                            >
                                <span>Explore Collection</span>
                                <ArrowRight size={20} />
                            </Link>
                            <Link
                                to="/collections"
                                className="inline-flex justify-center items-center space-x-3 bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full hover:bg-white hover:text-primary transition-all duration-300 font-medium"
                            >
                                <span>View Lookbook</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features / Benefits - Floating Glass */}
            <section className="container mx-auto px-6 -mt-20 relative z-20 mb-24">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { icon: ShieldCheck, title: "Premium Quality", desc: "Crafted with excellence" },
                        { icon: Truck, title: "Free Shipping", desc: "On orders over $500" },
                        { icon: Clock, title: "365-Day Returns", desc: "Stress-free shopping" }
                    ].map((feature, idx) => (
                        <div key={idx} className="glass p-8 rounded-2xl flex items-center space-x-6 hover:bg-white/90 transition-colors duration-300">
                            <div className="p-4 bg-accent/10 text-accent rounded-full">
                                <feature.icon size={28} strokeWidth={1.5} />
                            </div>
                            <div>
                                <h3 className="font-serif font-bold text-xl text-primary">{feature.title}</h3>
                                <p className="text-gray-500 text-sm mt-1">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Categories Section - Large Tiles */}
            <section className="container mx-auto px-6 mb-32">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <span className="text-accent font-bold tracking-widest uppercase text-xs mb-2 block">Categories</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary">Browse by Room</h2>
                    </div>
                    <Link to="/shop" className="hidden md:flex items-center space-x-2 text-primary hover:text-accent transition-colors group">
                        <span className="font-medium border-b border-transparent group-hover:border-accent pb-0.5">View All Categories</span>
                        <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px]">
                    {/* Main Large Tile */}
                    <Link to="/shop?category=living-room" className="md:col-span-6 group relative rounded-3xl overflow-hidden h-96 md:h-full shadow-lg">
                        <img src={categories[0].image} alt="Living Room" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80"></div>
                        <div className="absolute bottom-8 left-8 text-white">
                            <h3 className="text-3xl font-serif font-bold mb-2">Living Room</h3>
                            <span className="inline-flex items-center text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                Shop Now <ArrowRight size={16} className="ml-2" />
                            </span>
                        </div>
                    </Link>

                    {/* Right Grid */}
                    <div className="md:col-span-6 grid grid-cols-2 gap-6 h-full">
                        {categories.slice(1, 5).map((cat) => (
                            <Link key={cat.id} to={`/shop?category=${cat.id}`} className="group relative rounded-3xl overflow-hidden h-64 md:h-auto shadow-md">
                                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <h3 className="text-white text-2xl font-serif font-bold drop-shadow-md">{cat.name}</h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Collection */}
            <section className="bg-surface py-24">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16 max-w-2xl mx-auto">
                        <span className="text-accent font-bold tracking-widest uppercase text-xs mb-3 block">Exclusive</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Featured Collection</h2>
                        <p className="text-gray-500 leading-relaxed">
                            Discover our most coveted pieces, hand-selected for their exceptional design and craftsmanship.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    <div className="mt-16 text-center">
                        <Link to="/shop" className="inline-flex items-center space-x-2 border-b-2 border-primary pb-1 text-primary font-medium hover:text-accent hover:border-accent transition-all">
                            <span>View All Products</span>
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Newsletter - Minimalist */}
            <section className="container mx-auto px-6 py-32">
                <div className="bg-primary rounded-[3rem] overflow-hidden relative text-center py-24 px-6">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Join the Inner Circle</h2>
                        <p className="text-gray-400 mb-10 text-lg font-light">
                            Subscribe to receive exclusive access to new collections, interior design tips, and special offers.
                        </p>
                        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="flex-1 px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-accent focus:bg-white/10 transition-all backdrop-blur-sm"
                            />
                            <button className="px-10 py-4 bg-accent text-white rounded-full hover:bg-accent/90 transition-colors font-bold shadow-glow">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
