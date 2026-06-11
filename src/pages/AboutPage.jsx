import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Users, 
  Target, 
  Heart, 
  Globe, 
  Award, 
  TrendingUp,
  Shield,
  Clock,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';

const AboutPage = () => {
  useEffect(() => {
    document.title = 'About Us | BoardBank - Modern Banking for Everyone';
  }, []);

  const [storyRef, storyInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [valuesRef, valuesInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [teamRef, teamInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const stats = [
    { value: '2M+', label: 'Active Users', icon: Users },
    { value: '50+', label: 'Countries', icon: Globe },
    { value: '99.9%', label: 'Uptime', icon: Clock },
    { value: '$5B+', label: 'Transactions', icon: TrendingUp }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Trust & Security',
      description: 'We prioritize the security of your money and data above everything else.'
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'Every decision we make starts with how it benefits our customers.'
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'We constantly push boundaries to create better banking experiences.'
    },
    {
      icon: Heart,
      title: 'Financial Inclusion',
      description: 'We believe everyone deserves access to quality financial services.'
    },
    {
      icon: Globe,
      title: 'Sustainability',
      description: 'We are committed to building a sustainable future for generations to come.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, big or small.'
    }
  ];

  const team = [
    {
      name: 'Sarah Chen',
      role: 'CEO & Co-Founder',
      bio: 'Former VP at Goldman Sachs with 15+ years in fintech.',
      image: 'SC'
    },
    {
      name: 'Marcus Williams',
      role: 'CTO & Co-Founder',
      bio: 'Ex-Google engineer, built banking systems used by millions.',
      image: 'MW'
    },
    {
      name: 'Elena Rodriguez',
      role: 'Head of Product',
      bio: 'Product leader with experience at Stripe and Square.',
      image: 'ER'
    },
    {
      name: 'David Kim',
      role: 'Chief Security Officer',
      bio: 'Cybersecurity expert, former NSA security architect.',
      image: 'DK'
    }
  ];

  const timeline = [
    { year: '2020', title: 'BoardBank Founded', description: 'Started with a mission to make banking fair and accessible.' },
    { year: '2021', title: '1 Million Users', description: 'Reached our first million customers in record time.' },
    { year: '2022', title: 'Series B Funding', description: 'Raised $150M to accelerate product development.' },
    { year: '2023', title: 'International Launch', description: 'Expanded services to 50+ countries worldwide.' },
    { year: '2024', title: 'AI Integration', description: 'Launched AI-powered financial insights and automation.' }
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
                Banking Built on <span className="gradient-text">Trust & Innovation</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                We're on a mission to make banking simple, fair, and accessible to everyone.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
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
          </div>
        </section>

        {/* Our Story Section */}
        <section ref={storyRef} className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={storyInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                  Our <span className="gradient-text">Story</span>
                </h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    BoardBank was founded in 2020 by a team of fintech veterans who were frustrated 
                    with the state of traditional banking. Hidden fees, poor customer service, and 
                    outdated technology were the norm - and we knew there had to be a better way.
                  </p>
                  <p>
                    We set out to create a bank that puts customers first. No hidden fees, 
                    transparent pricing, and cutting-edge technology that makes managing money 
                    simple and intuitive.
                  </p>
                  <p>
                    Today, BoardBank serves over 2 million customers across 50+ countries, 
                    processing billions in transactions while maintaining our commitment to 
                    fairness, transparency, and innovation.
                  </p>
                </div>
                <div className="mt-8">
                  <Button variant="primary">
                    Read Our Full Story
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={storyInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white">
                  <h3 className="text-2xl font-bold mb-6">Our Journey</h3>
                  <div className="space-y-6">
                    {timeline.map((item, index) => (
                      <div key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-20">
                          <span className="text-lg font-bold">{item.year}</span>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{item.title}</h4>
                          <p className="text-sm text-primary-100">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section ref={valuesRef} className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={valuesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Our Core <span className="gradient-text">Values</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section ref={teamRef} className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={teamInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Meet Our <span className="gradient-text">Leadership</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Experienced leaders passionate about transforming banking
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={teamInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {member.image}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-primary-600 font-medium mb-2">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Careers CTA */}
        <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Join Our Mission
              </h2>
              <p className="text-xl text-primary-100 mb-8">
                We're always looking for talented individuals who want to make banking better.
              </p>
              <Button variant="secondary" size="lg" className="bg-white text-primary-600 hover:bg-gray-50">
                View Open Positions
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;