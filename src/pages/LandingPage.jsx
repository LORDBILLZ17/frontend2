import React, { useEffect } from 'react';
import HeroSection from '../components/sections/HeroSection';
import FeaturesSection from '../components/sections/FeaturesSection'
import TrustSection from '../components/sections/TrustSection'
import HowItWorksSection from '../components/sections/HowItWorksSection'
import ProductsSection from '../components/sections/ProductsSection'
import CTASection from '../components/sections/CTASection'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const LandingPage = () => {
  // SEO Optimization
  useEffect(() => {
    document.title = 'BoardBank - Best Online Bank | Secure Digital Banking | No Fee Bank Account';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.content = 'BoardBank offers the best online banking experience with no hidden fees, fast transfers, and bank-grade security. Open your no-fee account in minutes. Join 2M+ satisfied customers.';
    }
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <TrustSection />
        <HowItWorksSection />
        <ProductsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;