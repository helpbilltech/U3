import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import ProductCard from '../components/ui/ProductCard';
import { products, categories } from '../utils/data';
import { FilterIcon } from 'lucide-react';
const Products = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'all');
  const [cart, setCart] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(product => product.category === selectedCategory));
    }
  }, [selectedCategory]);
  const handleAddToCart = product => {
    setCart(prevCart => {
      const existingProduct = prevCart.find(item => item.id === product.id);
      if (existingProduct) {
        return prevCart.map(item => item.id === product.id ? {
          ...item,
          quantity: item.quantity + 1
        } : item);
      } else {
        return [...prevCart, {
          ...product,
          quantity: 1
        }];
      }
    });
  };
  return <Layout cartItemsCount={cart.reduce((total, item) => total + item.quantity, 0)}>
      <div className="bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Our Products</h1>
          <p className="text-gray-600 mb-8">
            Discover our range of 100% natural skincare products
          </p>
          {/* Mobile Filter Toggle */}
          <div className="md:hidden mb-4">
            <button onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)} className="cursor-target flex items-center px-4 py-2 bg-white rounded-md shadow-sm">
              <FilterIcon size={16} className="mr-2" />
              Filter Products
            </button>
          </div>
          <div className="flex flex-col md:flex-row">
            {/* Category Filter */}
            <div className={`md:w-1/4 lg:w-1/5 md:pr-8 ${isMobileFilterOpen ? 'block' : 'hidden'} md:block`}>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h2 className="text-lg font-semibold mb-4">Categories</h2>
                <ul className="space-y-2">
                  {categories.map(category => <li key={category.id}>
                      <button onClick={() => setSelectedCategory(category.id)} className={`cursor-target w-full text-left px-2 py-1.5 rounded-md transition-colors ${selectedCategory === category.id ? 'bg-black text-white' : 'hover:bg-gray-100'}`}>
                        {category.name}
                      </button>
                    </li>)}
                </ul>
              </div>
            </div>
            {/* Product Grid */}
            <div className="md:w-3/4 lg:w-4/5">
              {filteredProducts.length === 0 ? <div className="bg-white p-8 rounded-lg text-center">
                  <p className="text-gray-600">
                    No products found in this category.
                  </p>
                </div> : <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProducts.map(product => <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />)}
                </div>}
            </div>
          </div>
        </div>
      </div>
    </Layout>;
};
export default Products;