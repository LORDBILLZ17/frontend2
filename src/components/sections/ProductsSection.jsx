import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CreditCard, PiggyBank, TrendingUp, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';

const products = [
  {
    icon: CreditCard,
    title: 'BoardBank Checking',
    description: 'No monthly fees, early direct deposit, and a sleek metal debit card.',
    features: [
      'No minimum balance',
      'Free ATM withdrawals worldwide',
      'Real-time transaction alerts',
      'Virtual card for online shopping'
    ],
    color: 'from-blue-500 to-blue-600',
    highlight: 'Most Popular'
  },
  {
    icon: PiggyBank,
    title: 'High-Yield Savings',
    description: 'Earn 5.00% APY with automated savings tools and no caps.',
    features: [
      'No minimum to open',
      'Daily compounding interest',
      'Automatic savings rules',
      'FDIC insured up to $250K'
    ],
    color: 'from-green-500 to-green-600'
  },
  {
    icon: TrendingUp,
    title: 'BoardBank Credit',
    description: 'Build credit responsibly with our secured card and credit builder loan.',
    features: [
      'No credit check required',
      'Reports to all three bureaus',
      'Automatic payments',
      'Credit monitoring included'
    ],
    color: 'from-purple-500 to-purple-600',
    highlight: 'New'
  }
];

const ProductsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section id="products" ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Products Designed for <span className="gradient-text">Your Success</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the accounts that fit your financial goals
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              {product.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span className="px-4 py-1 bg-primary-600 text-white text-sm font-semibold rounded-full">
                    {product.highlight}
                  </span>
                </div>
              )}
              
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 h-full hover:shadow-2xl transition-shadow duration-300">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${product.color} flex items-center justify-center mb-6`}>
                  <product.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {product.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {product.description}
                </p>
                
                <ul className="space-y-3 mb-8">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button variant="outline" className="w-full justify-between">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;