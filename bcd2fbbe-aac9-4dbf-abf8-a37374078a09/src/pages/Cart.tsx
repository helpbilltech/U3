import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Button from '../components/ui/Button';
import { Trash2Icon, ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import Magnet from '../components/ui/Magnet';
const Cart = () => {
  const [cart, setCart] = useState([{
    id: 1,
    name: 'Natural Cleanser',
    price: 200,
    image: "/photo_2025-09-20_21-42-57.jpg",
    quantity: 1
  }, {
    id: 4,
    name: 'Rose Water Spray',
    price: 200,
    image: "/photo_2025-09-20_21-43-01.jpg",
    quantity: 2
  }]);
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCart(prevCart => prevCart.map(item => item.id === id ? {
      ...item,
      quantity: newQuantity
    } : item));
  };
  const removeItem = id => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 50;
  const total = subtotal + shipping;
  return <Layout cartItemsCount={cart.reduce((total, item) => total + item.quantity, 0)}>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">Your Shopping Cart</h1>
        {cart.length === 0 ? <div className="text-center py-16">
            <p className="text-xl text-gray-600 mb-8">Your cart is empty</p>
            <Link to="/products">
              <Button variant="primary" size="lg" className="cursor-target">
                Continue Shopping
              </Button>
            </Link>
          </div> : <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart Items */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="py-4 px-6 text-left">Product</th>
                      <th className="py-4 px-6 text-center">Price</th>
                      <th className="py-4 px-6 text-center">Quantity</th>
                      <th className="py-4 px-6 text-right">Total</th>
                      <th className="py-4 px-6"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map(item => <tr key={item.id} className="border-b border-gray-200">
                        <td className="py-4 px-6">
                          <div className="flex items-center">
                            <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-md mr-4" />
                            <Link to={`/product/${item.id}`} className="cursor-target hover:underline">
                              {item.name}
                            </Link>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-center">
                          ETB {item.price}
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center justify-center">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="cursor-target p-1 rounded-full hover:bg-gray-100">
                              -
                            </button>
                            <span className="mx-2">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="cursor-target p-1 rounded-full hover:bg-gray-100">
                              +
                            </button>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-right font-medium">
                          ETB {item.price * item.quantity}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button onClick={() => removeItem(item.id)} className="cursor-target text-gray-500 hover:text-red-500" aria-label="Remove item">
                            <Trash2Icon size={18} />
                          </button>
                        </td>
                      </tr>)}
                  </tbody>
                </table>
              </div>
              <div className="mt-8 flex justify-between">
                <Link to="/products" className="cursor-target inline-flex items-center text-gray-600">
                  <ArrowLeftIcon size={16} className="mr-2" />
                  Continue Shopping
                </Link>
                <button onClick={() => setCart([])} className="cursor-target text-red-500 hover:text-red-600">
                  Clear Cart
                </button>
              </div>
            </div>
            {/* Order Summary */}
            <div className="lg:w-1/3">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-bold mb-6">Order Summary</h2>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">ETB {subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-medium">ETB {shipping}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between font-bold">
                      <span>Total</span>
                      <span>ETB {total}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <Magnet padding={50} magnetStrength={30}>
                    <Button variant="primary" size="lg" fullWidth className="cursor-target flex items-center justify-center">
                      Checkout <ArrowRightIcon size={16} className="ml-2" />
                    </Button>
                  </Magnet>
                </div>
              </div>
            </div>
          </div>}
      </div>
    </Layout>;
};
export default Cart;