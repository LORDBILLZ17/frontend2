import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Shield, Zap, PiggyBank, Lock } from 'lucide-react';
import Card from '../ui/Card';

const features = [
  {
    icon: Shield,
    title: 'No Hidden Fees',
    description: 'Zero monthly fees, zero overdraft fees, zero minimum balance. What you see is what you get.',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Zap,
    title: 'Fast Transfers',
    description: 'Send and receive money instantly. Access your paycheck up to 2 days early.',
    color: 'from-primary-500 to-primary-600'
  },
  {
    icon: Lock,
    title: 'Bank-Grade Security',
    description: '256-bit encryption, biometric authentication, and real-time fraud monitoring.',
    color: 'from-indigo-500 to-indigo-600'
  },
  {
    icon: PiggyBank,
    title: 'Smart Savings',
    description: 'Automated savings tools that help you reach your goals faster with high-yield interest.',
    color: 'from-green-500 to-green-600'
  }
];

const FeaturesSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section id="features" ref={ref} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Banking That <span className="gradient-text">Works for You</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to manage your money, without the traditional banking headaches.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-xl transition-shadow duration-300">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;