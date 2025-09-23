import React from 'react';
import ProductCard from '../ui/ProductCard';
import { products } from '../../utils/data';
interface FeaturedProductsProps {
  onAddToCart: (product: any) => void;
}
const FeaturedProducts = ({
  onAddToCart
}: FeaturedProductsProps) => {
  // Take only the first 4 products for featured section
  const featuredProducts = products.slice(0, 4);
  return <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Featured Products</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our most popular natural skincare products, carefully
            formulated with premium ingredients to enhance your natural beauty.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map(product => <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />)}
        </div>
        <div className="text-center mt-12">
          <a href="/products" className="cursor-target inline-block px-8 py-3 bg-black text-white font-medium rounded-md hover:bg-gray-800 transition-colors">
            View All Products
          </a>
        </div>
      </div>
    </section>;
};
export default FeaturedProducts;