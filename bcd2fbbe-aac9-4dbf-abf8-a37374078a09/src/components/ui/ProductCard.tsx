import React from 'react';
import { ShoppingBagIcon } from 'lucide-react';
import Magnet from './Magnet';
import { motion } from 'framer-motion';
interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: number;
    image: string;
    description: string;
  };
  onAddToCart: (product: any) => void;
}
const ProductCard = ({
  product,
  onAddToCart
}: ProductCardProps) => {
  return <motion.div whileHover={{
    y: -5
  }} transition={{
    duration: 0.3
  }} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
      <div className="h-64 overflow-hidden relative group">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-[#8a9e8a] bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
          <motion.div initial={{
          opacity: 0,
          scale: 0.8
        }} whileHover={{
          opacity: 1,
          scale: 1
        }} className="bg-white bg-opacity-90 px-4 py-2 rounded-md">
            <span className="text-[#3c4e3c] font-medium">View Details</span>
          </motion.div>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-medium text-[#3c4e3c] mb-2">
          {product.name}
        </h3>
        <p className="text-[#5c6d5c] text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-medium text-[#3c4e3c]">
            ETB {product.price}
          </span>
          <Magnet padding={20} magnetStrength={30}>
            <button onClick={() => onAddToCart(product)} className="cursor-target bg-[#8a9e8a] text-white p-3 rounded-full hover:bg-[#6a8a6a] transition-colors" aria-label="Add to cart">
              <ShoppingBagIcon size={18} />
            </button>
          </Magnet>
        </div>
      </div>
    </motion.div>;
};
export default ProductCard;