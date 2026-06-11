import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ShieldCheck, Award, Users, TrendingUp } from 'lucide-react';

const TrustSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const stats = [
    { value: '2M+', label: 'Active Users', icon: Users },
    { value: '$5B+', label: 'Transactions Processed', icon: TrendingUp },
    { value: '99.9%', label: 'Uptime', icon: ShieldCheck },
    { value: '50+', label: 'Security Awards', icon: Award }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Member since 2022',
      content: 'BoardBank has completely changed how I manage my finances. The app is intuitive and the customer service is outstanding.',
      rating: 5
    },
    {
      name: "Michael Chen",
      role: 'Member since 2021',
      content: "Finally, a bank that doesn't nickel and dime you with fees. The early paycheck feature is a game-changer.",
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Member since 2023',
      content: 'The security features give me peace of mind. I can track everything in real-time and the fraud protection is top-notch.',
      rating: 5
    }
  ];

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Security Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-green-50 rounded-full mb-6">
            <ShieldCheck className="w-5 h-5 text-green-600 mr-2" />
            <span className="text-sm font-medium text-green-700">
              FDIC Insured up to $250,000
            </span>
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Your Money is <span className="gradient-text">Safe With Us</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Industry-leading security meets exceptional service
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
                <stat.icon className="w-8 h-8 text-primary-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Security Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl p-8 lg:p-12 mb-20"
        >
          <div className="grid lg:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Advanced Encryption
              </h3>
              <p className="text-gray-600">
                256-bit AES encryption protects every transaction and piece of personal data.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Biometric Authentication
              </h3>
              <p className="text-gray-600">
                Fingerprint and facial recognition ensure only you can access your account.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                24/7 Fraud Monitoring
              </h3>
              <p className="text-gray-600">
                Real-time alerts and AI-powered detection prevent unauthorized activity.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Testimonials */}
        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-4">"{testimonial.content}"</p>
              <div>
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;