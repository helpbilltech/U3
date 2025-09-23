import React from 'react';
import { Leaf, Shield, Sparkles, Heart } from 'lucide-react';
import Magnet from '../ui/Magnet';
const Benefits = () => {
  const benefits = [{
    icon: <Leaf size={32} />,
    title: '100% Natural',
    description: 'All our products are made with natural ingredients, free from harmful chemicals.'
  }, {
    icon: <Shield size={32} />,
    title: 'Dermatologically Tested',
    description: 'Our products are tested and proven safe for all skin types.'
  }, {
    icon: <Sparkles size={32} />,
    title: 'Effective Results',
    description: "See visible improvements in your skin's appearance and health."
  }, {
    icon: <Heart size={32} />,
    title: 'Cruelty-Free',
    description: 'We never test on animals and respect all living beings.'
  }];
  return <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose U3 Natural</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our commitment to natural beauty goes beyond our products. We
            believe in sustainable practices and ethical standards.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => <Magnet key={index} padding={30} magnetStrength={15}>
              <div className="cursor-target bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="text-black mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            </Magnet>)}
        </div>
      </div>
    </section>;
};
export default Benefits;