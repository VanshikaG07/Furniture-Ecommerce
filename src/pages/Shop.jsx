import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X, Search } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { categories } from '../data/products';
import ProductCard from '../components/ProductCard';

const Shop = () => {
    const { products } = useProducts();
    const [searchParams, setSearchParams] = useSearchParams();

    const [filteredProducts, setFilteredProducts] = useState(products);
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    // Filter States
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
    const [priceRange, setPriceRange] = useState(2000);
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('newest');

    useEffect(() => {
        let result = [...products];

        // Filter by Category
        if (selectedCategory !== 'all') {
            result = result.filter(p => p.category === selectedCategory);
        }

        // Filter by Price
        result = result.filter(p => p.price <= priceRange);

        // Search
        if (searchQuery) {
            result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
        }

        // Sort
        if (sortBy === 'price-low') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'rating') {
            result.sort((a, b) => b.rating - a.rating);
        } else {
            // Newest (default) - assuming higher ID or 'new' flag
            result.sort((a, b) => (b.new === a.new ? 0 : b.new ? 1 : -1));
        }

        setFilteredProducts(result);
    }, [products, selectedCategory, priceRange, searchQuery, sortBy]);

    // Update URL when category changes
    useEffect(() => {
        if (selectedCategory === 'all') {
            searchParams.delete('category');
        } else {
            searchParams.set('category', selectedCategory);
        }
        setSearchParams(searchParams);
    }, [selectedCategory, setSearchParams]);

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <h1 className="text-3xl font-serif font-bold">Shop All Products</h1>

                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search furniture..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                        />
                    </div>
                    <button
                        className="md:hidden p-2 border border-gray-200 rounded-lg"
                        onClick={() => setIsFilterOpen(true)}
                    >
                        <Filter size={20} />
                    </button>
                </div>
            </div>

            <div className="flex gap-8">
                {/* Sidebar Filters (Desktop) */}
                <aside className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-white p-6 shadow-xl transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 md:shadow-none md:p-0 md:block md:w-64
          ${isFilterOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
                    <div className="flex justify-between items-center mb-6 md:hidden">
                        <h2 className="text-xl font-bold">Filters</h2>
                        <button onClick={() => setIsFilterOpen(false)}><X size={24} /></button>
                    </div>

                    <div className="space-y-8">
                        {/* Categories */}
                        <div>
                            <h3 className="font-semibold mb-4">Categories</h3>
                            <div className="space-y-2">
                                <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="category"
                                        checked={selectedCategory === 'all'}
                                        onChange={() => setSelectedCategory('all')}
                                        className="text-primary focus:ring-primary"
                                    />
                                    <span>All Categories</span>
                                </label>
                                {categories.map(cat => (
                                    <label key={cat.id} className="flex items-center space-x-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="category"
                                            checked={selectedCategory === cat.id}
                                            onChange={() => setSelectedCategory(cat.id)}
                                            className="text-primary focus:ring-primary"
                                        />
                                        <span>{cat.name}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div>
                            <h3 className="font-semibold mb-4">Max Price: ${priceRange}</h3>
                            <input
                                type="range"
                                min="0"
                                max="2000"
                                step="50"
                                value={priceRange}
                                onChange={(e) => setPriceRange(Number(e.target.value))}
                                className="w-full accent-primary"
                            />
                            <div className="flex justify-between text-sm text-gray-500 mt-2">
                                <span>$0</span>
                                <span>$2000+</span>
                            </div>
                        </div>

                        {/* Sort By */}
                        <div>
                            <h3 className="font-semibold mb-4">Sort By</h3>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                            >
                                <option value="newest">Newest Arrivals</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="rating">Top Rated</option>
                            </select>
                        </div>
                    </div>
                </aside>

                {/* Overlay for mobile filter */}
                {isFilterOpen && (
                    <div
                        className="fixed inset-0 bg-black/50 z-40 md:hidden"
                        onClick={() => setIsFilterOpen(false)}
                    />
                )}

                {/* Product Grid */}
                <div className="flex-1">
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <h3 className="text-xl font-medium text-gray-900">No products found</h3>
                            <p className="text-gray-500 mt-2">Try adjusting your filters or search query.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Shop;
