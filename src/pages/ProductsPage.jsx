import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  CreditCard, 
  PiggyBank, 
  TrendingUp, 
  Shield, 
  Zap, 
  Globe, 
  Smartphone,
  ArrowRight,
  CheckCircle,
  Star
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';

const ProductsPage = () => {
  useEffect(() => {
    document.title = 'Products | BoardBank - Modern Banking Solutions';
  }, []);

  const [featuresRef, featuresInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const products = [
    {
      icon: CreditCard,
      title: 'BoardBank Checking',
      tagline: 'Everyday banking made effortless',
      description: 'A checking account designed for the modern world with no hidden fees and powerful features.',
      price: '$0',
      priceLabel: 'No monthly fees',
      features: [
        'No minimum balance required',
        'Free ATM withdrawals worldwide',
        'Early direct deposit - get paid up to 2 days early',
        'Premium metal debit card',
        'Real-time transaction alerts',
        'Virtual cards for online shopping',
        'Mobile check deposit',
        '24/7 customer support'
      ],
      color: 'from-blue-500 to-blue-600',
      badge: 'Most Popular',
      cta: 'Open Checking Account'
    },
    {
      icon: PiggyBank,
      title: 'High-Yield Savings',
      tagline: 'Watch your money grow faster',
      description: 'Earn industry-leading interest rates with no caps or minimum balance requirements.',
      price: '5.00%',
      priceLabel: 'APY',
      features: [
        'No minimum to open',
        'Daily compounding interest',
        'Automatic savings rules',
        'Round-up savings feature',
        'Savings goals tracker',
        'FDIC insured up to $250K',
        'No withdrawal limits',
        'Interest paid monthly'
      ],
      color: 'from-green-500 to-green-600',
      cta: 'Start Saving'
    },
    {
      icon: TrendingUp,
      title: 'Credit Builder',
      tagline: 'Build your credit responsibly',
      description: 'Establish or improve your credit score with our secured card and credit builder loan.',
      price: '$0',
      priceLabel: 'Annual fee',
      features: [
        'No credit check required',
        'Reports to all three credit bureaus',
        'Automatic payments',
        'Credit monitoring included',
        'Graduate to unsecured card',
        'Cash back rewards',
        'No hidden fees',
        'Mobile app management'
      ],
      color: 'from-purple-500 to-purple-600',
      badge: 'Build Credit',
      cta: 'Apply Now'
    }
  ];

  const comparisons = [
    {
      feature: 'Monthly Fee',
      boardbank: '$0',
      traditional: '$12-25',
      otherDigital: '$0-5'
    },
    {
      feature: 'Minimum Balance',
      boardbank: '$0',
      traditional: '$1,500+',
      otherDigital: '$0'
    },
    {
      feature: 'ATM Fees',
      boardbank: '$0 worldwide',
      traditional: '$3-5 per use',
      otherDigital: 'Limited network'
    },
    {
      feature: 'Interest Rate (Savings)',
      boardbank: '5.00% APY',
      traditional: '0.01% APY',
      otherDigital: '0.50-4.00% APY'
    },
    {
      feature: 'Early Direct Deposit',
      boardbank: 'Up to 2 days',
      traditional: 'Not available',
      otherDigital: 'Up to 2 days'
    },
    {
      feature: 'Customer Support',
      boardbank: '24/7 Live',
      traditional: 'Business hours',
      otherDigital: 'Chat only'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 via-white to-blue-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Banking Products <span className="gradient-text">Built for You</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Choose from our suite of modern banking products designed to help you save more, 
                spend smarter, and reach your financial goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="primary" size="lg">
                  Compare Products
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button variant="outline" size="lg">
                  Talk to an Expert
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  {product.badge && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                      <span className="px-4 py-1 bg-primary-600 text-white text-sm font-semibold rounded-full shadow-lg">
                        {product.badge}
                      </span>
                    </div>
                  )}
                  
                  <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 h-full hover:shadow-2xl transition-all duration-300">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${product.color} flex items-center justify-center mb-6`}>
                      <product.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {product.title}
                    </h3>
                    <p className="text-primary-600 font-semibold mb-2">{product.tagline}</p>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    
                    <div className="mb-6">
                      <span className="text-3xl font-bold text-gray-900">{product.price}</span>
                      <span className="text-gray-500 ml-2">{product.priceLabel}</span>
                    </div>
                    
                    <ul className="space-y-3 mb-8">
                      {product.features.slice(0, 5).map((feature, i) => (
                        <li key={i} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      variant={index === 0 ? 'primary' : 'outline'} 
                      className="w-full"
                    >
                      {product.cta}
                    </Button>
                    
                    <p className="text-center text-sm text-gray-500 mt-3">
                      + {product.features.length - 5} more features
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Comparison */}
        <section ref={featuresRef} className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={featuresInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                How We <span className="gradient-text">Compare</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                See why BoardBank is the smart choice for your money
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={featuresInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-primary-600 to-primary-700 text-white">
                      <th className="px-6 py-4 text-left">Feature</th>
                      <th className="px-6 py-4 text-center">BoardBank</th>
                      <th className="px-6 py-4 text-center">Traditional Banks</th>
                      <th className="px-6 py-4 text-center">Other Digital Banks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisons.map((item, index) => (
                      <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900">{item.feature}</td>
                        <td className="px-6 py-4 text-center">
                          <span className="inline-flex items-center text-green-600 font-semibold">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            {item.boardbank}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center text-gray-600">{item.traditional}</td>
                        <td className="px-6 py-4 text-center text-gray-600">{item.otherDigital}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </section>

        {/* All Features Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Everything You Need in a Modern Bank
              </h2>
              <p className="text-xl text-gray-600">
                All accounts come with these premium features
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Shield, title: 'Bank-Level Security', desc: '256-bit encryption and fraud protection' },
                { icon: Zap, title: 'Instant Transfers', desc: 'Send money in seconds, not days' },
                { icon: Globe, title: 'Global Access', desc: 'Use your card anywhere in the world' },
                { icon: Smartphone, title: 'Mobile First', desc: 'Full-featured mobile banking app' },
                { icon: CreditCard, title: 'Virtual Cards', desc: 'Shop online securely with virtual cards' },
                { icon: TrendingUp, title: 'Smart Insights', desc: 'AI-powered spending analysis' },
                { icon: PiggyBank, title: 'Automated Savings', desc: 'Set it and forget it savings tools' },
                { icon: Star, title: 'Rewards Program', desc: 'Earn points on every purchase' }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <feature.icon className="w-8 h-8 text-primary-600 mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Ready to Upgrade Your Banking Experience?
              </h2>
              <p className="text-xl text-primary-100 mb-8">
                Join millions of satisfied customers who've made the switch to smarter banking.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register">
                  <Button variant="secondary" size="lg" className="bg-white text-primary-600 hover:bg-gray-50">
                    Open Free Account
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                  Schedule a Demo
                </Button>
              </div>
              <p className="text-primary-100 text-sm mt-4">
                No credit check • No minimum deposit • 2-minute signup
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProductsPage; 