import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { products } from '../utils/data';
import { MinusIcon, PlusIcon, ArrowLeftIcon, ShoppingBagIcon } from 'lucide-react';
import Button from '../components/ui/Button';
import Magnet from '../components/ui/Magnet';
const ProductDetail = () => {
  const {
    id
  } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState('description');
  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
    }
  }, [id]);
  const handleAddToCart = () => {
    if (!product) return;
    setCart(prevCart => {
      const existingProduct = prevCart.find(item => item.id === product.id);
      if (existingProduct) {
        return prevCart.map(item => item.id === product.id ? {
          ...item,
          quantity: item.quantity + quantity
        } : item);
      } else {
        return [...prevCart, {
          ...product,
          quantity
        }];
      }
    });
  };
  if (!product) {
    return <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-xl">Product not found</p>
          <Link to="/products" className="cursor-target text-black underline mt-4 inline-block">
            Back to products
          </Link>
        </div>
      </Layout>;
  }
  return <Layout cartItemsCount={cart.reduce((total, item) => total + item.quantity, 0)}>
      <div className="container mx-auto px-4 py-12">
        <Link to="/products" className="cursor-target inline-flex items-center text-gray-600 mb-8">
          <ArrowLeftIcon size={16} className="mr-2" />
          Back to products
        </Link>
        <div className="flex flex-col md:flex-row gap-8">
          {/* Product Image */}
          <div className="md:w-1/2">
            <div className="bg-gray-50 rounded-lg overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-auto object-contain" />
            </div>
          </div>
          {/* Product Info */}
          <div className="md:w-1/2">
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <div className="text-2xl font-semibold mb-6">
              ETB {product.price}
            </div>
            <p className="text-gray-600 mb-8">{product.description}</p>
            {/* Quantity Selector */}
            <div className="flex items-center mb-8">
              <span className="mr-4">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-md">
                <button onClick={() => setQuantity(prev => Math.max(1, prev - 1))} className="cursor-target px-3 py-1 border-r border-gray-300" disabled={quantity <= 1}>
                  <MinusIcon size={16} />
                </button>
                <span className="px-4 py-1">{quantity}</span>
                <button onClick={() => setQuantity(prev => prev + 1)} className="cursor-target px-3 py-1 border-l border-gray-300">
                  <PlusIcon size={16} />
                </button>
              </div>
            </div>
            {/* Add to Cart Button */}
            <Magnet padding={50} magnetStrength={30}>
              <Button variant="primary" size="lg" onClick={handleAddToCart} fullWidth className="cursor-target flex items-center justify-center">
                <ShoppingBagIcon size={18} className="mr-2" />
                Add to Cart
              </Button>
            </Magnet>
            {/* Product Tabs */}
            <div className="mt-12">
              <div className="flex border-b border-gray-200">
                <button onClick={() => setActiveTab('description')} className={`cursor-target px-4 py-2 font-medium ${activeTab === 'description' ? 'border-b-2 border-black' : 'text-gray-500'}`}>
                  Description
                </button>
                <button onClick={() => setActiveTab('benefits')} className={`cursor-target px-4 py-2 font-medium ${activeTab === 'benefits' ? 'border-b-2 border-black' : 'text-gray-500'}`}>
                  Benefits
                </button>
                <button onClick={() => setActiveTab('usage')} className={`cursor-target px-4 py-2 font-medium ${activeTab === 'usage' ? 'border-b-2 border-black' : 'text-gray-500'}`}>
                  How to Use
                </button>
              </div>
              <div className="py-4">
                {activeTab === 'description' && <p className="text-gray-600">{product.description}</p>}
                {activeTab === 'benefits' && <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    {product.benefits.map((benefit, index) => <li key={index}>{benefit}</li>)}
                  </ul>}
                {activeTab === 'usage' && <p className="text-gray-600">{product.usage}</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>;
};
export default ProductDetail;